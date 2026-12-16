// Film 101 · c09 THE STAGES (scenario 2030 / 2035 / 2040) + TODAY (July 1, 2027 · three steps) (B3) · rows 12.01-13.08 · 9:15.5-10:22.7
// S1 '12.01' ONE TAKE from c08's last frame (pixel-matched: the golden "?" with its sound rings): run the clock forward → the rings settle
//    into three gold year rings in depth (2030 · 2035 · 2040), the "?" flies ahead to the far light (2050); 12.02 we push up to the 2030
//    ring: it lights, KEYNES'S DEADLINE, the 1930 → 2030 line of 3.06 echoes inside it                 carrier: IRIS through the ring →
// S2 '12.03' 2030: a room: a row of A.I. discs, each with an I AM A MACHINE tag; a crisis protocol puck on the ceiling like a smoke
//    alarm, then one over every disc: AS STANDARD AS SMOKE ALARMS → 12.04 the round window at the back lights: 2035     IRIS through it →
// S3 '12.05' 2035: the round table of 8.03 out in the square, a lab tower behind it; the walls fold open: A PUBLIC COUNCIL · BELIEVERS
//    AND NON-BELIEVERS · NO SECRECY → 12.06 a ring in the sky lights: 2040                               carrier: IRIS through it →
// S4 '12.07' 2040: a city at night with places built for silence (a garden, a hall of silence, a dark-sky park), small discs in many
//    languages                                                     carrier: PULL (the whole city shrinks into a blank calendar page) →
// S5 '13.01' TODAY: a wall calendar, nothing on it → 13.02 the pages flip to JULY 2027, the 1st circled gold (WOW) → 13.03 the SB 243
//    report sheet (empty dashed bars: no data yet) → 13.04 the three empty bars fall and become three stones: 3 STEPS · NO LAW NEEDED  IRIS
//    out of stone 1 →
// S6 '13.05' 1 · the awe walk: you walk under a big dusk sky, looking up                               carrier: SLIDE →
// S7 '13.06' 2 · a week of seven screens, Sunday goes dark and is guarded                              carrier: PORTAL into the dark screen →
// S8 '13.07' 3 · the golden "?" in your hands; you take it to a person, the disc stays quiet → 13.08 it becomes the round shared bubble
//    "I don't know either." (960, 380)                                                               IRIS (SPOT.iris14) into c10 (2050)
import { Path2D } from '@napi-rs/canvas';
import * as K from '../lib/f101_kit.mjs';
import { kf, fadeOut, bez, CREAM, PAPERB, INKB, STEELC, STEELD } from '../lib/f101_lead.mjs';
import { LGROUND, LQ, louderQ, officeBlock, poseMix, track } from '../lib/f101_b3.mjs';
import { cam3, P3, square3, arrived } from './c06.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, drift, prng, halo, caps, capsW, big, T, measure, lin, rad,
  person, machine, stars, source, bubble, you101, town, sky, GOLD, CYAN, STEEL, INK, PAPER, QG, SPOT } = K;
const TAU = Math.PI * 2;
const cap = (ctx, s, u, col = P.cream, size = 30) => caps(ctx, s, 960, 846, u, { size, col, align: 'center', spacing: .24 });
// the camera inside a shot: zoom z about (cx, cy)
const zoomAt = (ctx, z, cx, cy) => { ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); };

// ======================================================================= S1 the tunnel of years
const VP = [960, 420], FT = 800, RZ = [5, 9, 13], ZG = 21, YRS = ['2030', '2035', '2040'];
const tunR = (Z, zc) => FT / Math.max(.4, Z - zc);
function yearRing(ctx, x, y, r, t, o = {}) {   // a gold year ring: cream and thin while waiting, gold and glowing when its year comes
  const a = o.a ?? 1, lit = clamp(o.lit ?? 0), e = clamp(o.draw ?? 1); if (a <= 0 || r < 2 || e <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; const lw = clamp(r * .011, 1.6, 4.5) * (1 + .7 * lit), a0 = -Math.PI / 2, a1 = a0 + TAU * Math.min(.9999, sineIO(e));   // a sweep of exactly 2π from -π/2 draws nothing in @napi-rs/canvas
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [m, al] of [[11, .045], [6, .07], [3, .12]]) { ctx.strokeStyle = rgba(QG.glow, al * lit); ctx.lineWidth = lw * m; ctx.beginPath(); ctx.ellipse(x, y, r, r * .97, 0, a0, a1); ctx.stroke(); } ctx.restore(); }
  ctx.strokeStyle = lit > 0 ? mixHex(P.cream, GOLD.lit, lit) : P.cream; ctx.globalAlpha *= lerp(.42, 1, lit); ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(x, y, r, r * .97, 0, a0, a1); ctx.stroke();
  ctx.restore();
  if (o.label && e > .6) { const s = Math.round(clamp(r * .1, 15, 40)), g = o.ang ?? -.7, cs = Math.cos(g), sn = Math.sin(g), lx = x + cs * (r + 12), ly = y + sn * (r * .97 + 12) + (sn > -.5 ? s * .4 : 0);
    caps(ctx, o.label, lx, ly, (o.la ?? 1) * span(e, .6, 1) * a, { size: s, col: lit > .3 ? GOLD.lit : P.cream, spacing: .14, align: cs > .35 ? 'left' : cs < -.35 ? 'right' : 'center' }); }
}
// the 1930 → 2030 line of 3.06, small, inside the 2030 ring
function keynesLine(ctx, t, u) {
  if (u <= 0) return; const x0 = 770, x1 = 1150, y = 600, e = expoOut(u), xe = lerp(x0, x1, e);
  ctx.save(); ctx.fillStyle = rgba(P.cream, .8); ctx.fillRect(x0, y - 1.5, xe - x0, 3);
  for (let k = 0; k <= 10; k++) { const x = lerp(x0, x1, k / 10); if (x > xe + 1) break; const b = k === 0 || k === 10; ctx.fillStyle = rgba(P.cream, b ? .9 : .4); ctx.fillRect(x - 1, y - (b ? 14 : 8), 2, b ? 28 : 16); }
  caps(ctx, '1930', x0, y + 42, clamp(u * 3), { size: 22, col: P.cream, align: 'center', spacing: .1 });
  if (e > .95) { caps(ctx, '2030', x1, y + 42, 1, { size: 22, col: GOLD.lit, align: 'center', spacing: .1 }); halo(ctx, x1, y, 110, .55, QG.glow, QG.core); ctx.fillStyle = QG.core; ctx.beginPath(); ctx.arc(x1, y, 8, 0, TAU); ctx.fill(); }
  ctx.restore();
}

// ======================================================================= S2 the room of 2030
const WIN2 = [960, 318, 92];
const DX2 = [400, 680, 960, 1240, 1520], DY2 = 548;
function alarm(ctx, x, y, s, t, o = {}) {   // a ceiling puck like a smoke alarm: o { a, on 0..1 (its ring light), blink 0..1 }
  const a = o.a ?? 1, on = clamp(o.on ?? 0); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#2a3770'; ctx.fillRect(-26, -30, 52, 14);
  ctx.fillStyle = lin(ctx, 0, -18, 0, 14, [[0, '#eef2fa'], [1, '#aab6d2']]); ctx.beginPath(); ctx.ellipse(0, -6, 52, 18, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#c9d3ea'; ctx.beginPath(); ctx.ellipse(0, -12, 40, 10, 0, 0, TAU); ctx.fill();
  if (on > 0) { const b = on * (o.blink != null ? o.blink : 1); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 0, 8, 120, [[0, rgba(STEEL.base, .35 * on)], [1, rgba(STEEL.base, 0)]]); ctx.fillRect(-130, -20, 260, 150); ctx.restore();
    ctx.strokeStyle = rgba(STEEL.lit, .85 * on); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 4, 44, 12, 0, .15, Math.PI - .15); ctx.stroke();
    ctx.fillStyle = mixHex('#7f8fb0', '#ffffff', b); ctx.beginPath(); ctx.arc(22, -2, 4, 0, TAU); ctx.fill(); if (b > .2) halo(ctx, 22, -2, 22, .6 * b, STEEL.base, '#ffffff'); }
  ctx.restore();
}
function machineTag(ctx, x, y, u, t) {   // a small cream tag on a string under a disc: I AM A MACHINE (indigo ink)
  if (u <= 0) return; const e = expoOut(u), w = 196, h = 40, yy = y + 30 * e, sw = Math.sin(t * 1.6 + x * .01) * .03 * e;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y - 24); ctx.lineTo(x, yy - h / 2); ctx.stroke();
  ctx.translate(x, yy); ctx.rotate(sw); ctx.fillStyle = rgba(P.night0, .4); ctx.beginPath(); ctx.roundRect(-w / 2 + 4, -h / 2 + 5, w, h, 6); ctx.fill();
  ctx.fillStyle = CREAM; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();
  T(ctx, 'I AM A MACHINE', 0, 7, { size: 17, weight: 700, col: INKB, align: 'center', spacing: .12, a: span(u, .3, .8) });
  ctx.restore();
}

// ======================================================================= S3 2035: the public council
const RING3 = [960, 152, 50], LAB3 = [1330, 520, 170, 330];   // the lab tower: x, base y (hidden behind the houses), w, h

// ======================================================================= S4 2040: the city of quiet places
function gardenPark(ctx, x, y, t, u) {   // a small garden: round trees, a path, warm lamps
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  halo(ctx, x, y - 40, 260, .3 * u, GOLD.base, GOLD.core);
  ctx.fillStyle = '#16305a'; ctx.beginPath(); ctx.ellipse(x, y + 4, 230, 26, 0, 0, TAU); ctx.fill();
  for (const [dx, h, r] of [[-150, 70, 46], [-70, 96, 58], [40, 84, 52], [140, 64, 40]]) { ctx.fillStyle = '#0d1a40'; ctx.fillRect(x + dx - 4, y - h, 8, h); ctx.fillStyle = mixHex('#1d4a5a', '#2a6a6a', .4); ctx.beginPath(); ctx.ellipse(x + dx, y - h - r * .55, r, r * .82, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = rgba(GOLD.lit, .25); ctx.beginPath(); ctx.ellipse(x + dx - r * .3, y - h - r * .9, r * .45, r * .25, -.4, 0, TAU); ctx.fill(); }
  for (const dx of [-110, 90]) { ctx.fillStyle = '#0d1a40'; ctx.fillRect(x + dx - 2, y - 58, 4, 58); halo(ctx, x + dx, y - 60, 40, .6, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x + dx, y - 60, 5, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function silenceHall(ctx, x, y, t, u) {   // a small round hall of silence: a low dome on columns, warm light inside, nobody inside visible
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); const w = 250, h = 120;
  halo(ctx, x, y - 70, 300, .35 * u, GOLD.base, GOLD.core);
  ctx.fillStyle = '#0d1640'; ctx.fillRect(x - w / 2 - 20, y - 10, w + 40, 14);
  ctx.fillStyle = rgba('#ffd98a', .75); ctx.fillRect(x - w / 2 + 10, y - h, w - 20, h - 10);
  ctx.fillStyle = rgba('#fff1c8', .5); ctx.fillRect(x - w / 2 + 10, y - h, w - 20, 14);
  for (let i = 0; i < 6; i++) { const cx = x - w / 2 + 14 + i * (w - 28) / 5; ctx.fillStyle = '#1b2a66'; ctx.fillRect(cx - 7, y - h, 14, h - 10); }
  ctx.fillStyle = '#22306e'; ctx.beginPath(); ctx.moveTo(x - w / 2 - 14, y - h + 2); ctx.quadraticCurveTo(x, y - h - 120, x + w / 2 + 14, y - h + 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w / 2 - 14, y - h + 2); ctx.quadraticCurveTo(x, y - h - 120, x + w / 2 + 14, y - h + 2); ctx.stroke();
  ctx.restore();
}
// city2040(ctx, t, o): the whole 2040 picture (no captions). o { p0, p1 (garden, hall) 0..1, dark (the dark-sky park: the sky above it goes
//   dark and fills with stars, people look up), langs 0..1, z }
const LANG4 = [['HINDI', 250, 236], ['YORUBA', 470, 178], ['TAMIL', 660, 262], ['SWAHILI', 850, 196], ['PORTUGUESE', 1060, 250], ['ARABIC', 1250, 186], ['QUECHUA', 1420, 262], ['KOREAN', 1600, 214], ['AMHARIC', 110, 170], ['BENGALI', 1790, 250]];
const PARK = (x) => x < 1130 ? 760 : 760 - 150 * sineIO(clamp((x - 1130) / 420)) + 18 * Math.sin((x - 1130) / 120);
function city2040(ctx, t, o = {}) {
  const dk = clamp(o.dark ?? 0), z = o.z ?? 1;
  ctx.save(); zoomAt(ctx, z, 960, 600);
  sky(ctx, t, { stars: .5, hor: 640, seed: 41, glow: .3 });
  // the dark-sky park (right): the town's glow goes out above it, many more stars come out
  if (dk > 0) { ctx.save(); ctx.fillStyle = rad(ctx, 1560, 470, 620, [[0, rgba('#03061a', .62 * dk)], [1, rgba('#03061a', 0)]]); ctx.fillRect(800, -200, 1400, 900); ctx.restore();
    stars(ctx, 4401, 160, t, [1180, 0, 740, 560], dk); halo(ctx, 1580, 300, 420, .1 * dk, '#8fa9e0', '#dfe8ff'); }
  town(ctx, t, { y: 520, seed: 41, lit: .9, scale: .8, river: false, valley: 900, valleyD: .5 });
  // the park's hill on the right (in front of the town's edge)
  ctx.fillStyle = '#0a1234'; ctx.beginPath(); ctx.moveTo(1000, 761); for (let x = 1000; x <= 1980; x += 20) ctx.lineTo(x, PARK(x)); ctx.lineTo(1980, H + 200); ctx.lineTo(1000, H + 200); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(P.halo0, .25 + .2 * dk); ctx.lineWidth = 2; ctx.beginPath(); for (let x = 1130; x <= 1980; x += 20) x === 1130 ? ctx.moveTo(x, PARK(x)) : ctx.lineTo(x, PARK(x)); ctx.stroke();
  // the promenade in front
  ctx.fillStyle = lin(ctx, 0, 740, 0, H, [[0, '#101a4c'], [1, '#080d2c']]); ctx.beginPath(); ctx.moveTo(-W, 740); ctx.lineTo(1130, 740); ctx.lineTo(1130, 762); ctx.lineTo(-W, 762); ctx.closePath(); ctx.fill(); ctx.fillRect(-W, 760, 1130 + W, H);
  ctx.fillStyle = rgba(INK.sub, .25); ctx.fillRect(-W, 740, 1130 + W, 2);
  const sc = (fn, x, y, k) => { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); fn(); ctx.restore(); };
  sc(() => gardenPark(ctx, 360, 770, t, clamp(o.p0 ?? 1)), 360, 770, 1.15);
  sc(() => silenceHall(ctx, 830, 770, t, clamp(o.p1 ?? 1)), 830, 770, 1.2);
  // the people in the park: small, sitting up on the hill, looking up
  if (dk > 0) for (const [x, h, d] of [[1450, 74, 1], [1520, 66, -1], [1700, 70, 1]]) person(ctx, x, PARK(x) + 3, h, { a: clamp(dk * 1.5 - .2), dir: d, look: .7, light: -d, back: .5, rim: '#9fb4e8' });
  // the discs of every language, small, high above the roofs
  const lg = clamp(o.langs ?? 0);
  if (lg > 0) LANG4.forEach(([name, x, y], i) => { const k = span(lg, i * .055, .4 + i * .055); if (k <= 0) return; const yy = y + (1 - expoOut(k)) * 30;
    machine(ctx, x, yy, 13, t, { think: .2, a: clamp(k * 2) }); caps(ctx, name, x, yy + 34, k, { size: 15, col: P.cream, align: 'center', spacing: .14 }); });
  ctx.restore();
}

// ======================================================================= S5 TODAY: the calendar, the report, the stones
const PAGE = [560, 110, 800, 650];                    // the calendar page (the pull window)
const MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
const firstDow = (y, m) => (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7;   // Monday = 0
const daysIn = (y, m) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
// calPage(ctx, x, y, w, h, year, month, o): a cream wall-calendar page, Monday first. o { a, circle 0..1 (day 1 circled gold), mark (the day to circle) }
function calPage(ctx, x, y, w, h, yr, mo, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(x + 10, y + 14, w, h, 8); ctx.fill();
  ctx.fillStyle = CREAM; ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
  ctx.fillStyle = rgba(PAPERB, .9); ctx.fillRect(x, y, w, 70);
  for (const dx of [.3, .7]) { ctx.fillStyle = '#3a4470'; ctx.beginPath(); ctx.arc(x + w * dx, y + 22, 9, 0, TAU); ctx.fill(); }
  T(ctx, `${MONTHS[mo]} ${yr}`, x + w / 2, y + 140, { size: 52, serif: true, col: INKB, align: 'center' });
  const gx = x + 50, gy = y + 210, cw = (w - 100) / 7, ch = (h - 250) / 6, f = firstDow(yr, mo), n = daysIn(yr, mo);
  ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, i) => T(ctx, d, gx + cw * (i + .5), gy - 12, { size: 18, weight: 700, col: rgba(INKB, .55), align: 'center' }));
  ctx.strokeStyle = rgba(INKB, .14); ctx.lineWidth = 1.5; for (let r = 0; r <= 6; r++) { ctx.beginPath(); ctx.moveTo(gx, gy + r * ch); ctx.lineTo(gx + cw * 7, gy + r * ch); ctx.stroke(); }
  let cell = null;
  for (let d = 1; d <= n; d++) { const k = f + d - 1, c = k % 7, r = Math.floor(k / 7), cx = gx + cw * (c + .5), cy = gy + r * ch + ch * .55; if (d === (o.mark ?? 1)) cell = [cx, cy - 8, cw, ch];
    T(ctx, String(d), cx, cy, { size: 22, weight: 600, col: rgba(INKB, d === (o.mark ?? 1) && (o.circle ?? 0) > 0 ? 1 : .75), align: 'center' }); }
  ctx.restore();
  return cell;
}
const REP = [1120, 200, 560, 520];                    // the report sheet
const STONES = [[560, 770], [960, 770], [1360, 770]];
function stone(ctx, x, y, s, t, o = {}) {   // a flat stepping stone (an ellipse with a lit top)
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const w = 150 * s, h = 44 * s, g = clamp(o.glow ?? 0);
  if (g > 0) halo(ctx, x, y - h * .2, w * 1.4, .45 * g, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x + 6, y + 10, w, h, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = mixHex('#3a4678', '#5a6496', .3); ctx.beginPath(); ctx.ellipse(x, y + 8, w, h, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y - h, 0, y + h, [[0, mixHex('#8a93c0', GOLD.lit, g * .7)], [1, mixHex('#4a5688', GOLD.base, g * .4)]]); ctx.beginPath(); ctx.ellipse(x, y, w, h, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba('#ffffff', .12); ctx.beginPath(); ctx.ellipse(x - w * .18, y - h * .38, w * .5, h * .28, -.05, 0, TAU); ctx.fill();
  if (o.n && (o.na ?? 1) > 0) T(ctx, String(o.n), x, y + 12, { size: 34, serif: true, col: rgba(INKB, .7), align: 'center', a: o.na ?? 1 });
  ctx.restore();
}

// ======================================================================= S6 the awe walk · S7 the week of screens · S8 take it to a person
const SCR = (i) => [300 + i * 220, 300, 170, 240];
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
function screenFeed(ctx, x, y, w, h, t, o = {}) {   // a glowing screen with a scrolling feed (steel-blue, never cyan); o { off 0..1, a, scroll }
  const a = o.a ?? 1, off = clamp(o.off ?? 0); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 8, y + 10, w, h, 16); ctx.fill();
  ctx.fillStyle = '#1c2a62'; ctx.beginPath(); ctx.roundRect(x - 8, y - 8, w + 16, h + 16, 20); ctx.fill();
  const lit = 1 - off;
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x + w / 2, y + h / 2, w * 1.3, [[0, rgba(STEEL.base, .22 * lit)], [1, rgba(STEEL.base, 0)]]); ctx.fillRect(x - w, y - h / 2, w * 3, h * 2); ctx.restore(); }
  ctx.fillStyle = mixHex('#0a1030', '#3a5a9a', lit); ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  if (lit > 0) { ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.clip(); const sc = (o.scroll ?? t * 60) % 70;
    for (let k = -1; k < 5; k++) { const cy = y + 10 + k * 70 - sc; ctx.fillStyle = rgba('#dfe8ff', .55 * lit); ctx.beginPath(); ctx.roundRect(x + 12, cy, w - 24, 56, 8); ctx.fill();
      ctx.fillStyle = rgba('#3a5a9a', .7 * lit); ctx.beginPath(); ctx.arc(x + 30, cy + 18, 9, 0, TAU); ctx.fill(); ctx.fillRect(x + 46, cy + 12, w - 80, 6); ctx.fillRect(x + 22, cy + 34, w - 60, 6); }
    ctx.restore(); }
  ctx.restore();
}

export default async function c09(Tm, R) {
  const t13 = R['11.13'];
  // ================================================================ S1 the tunnel of years
  const zc = (t, s) => { const tCl = s.w('clock'), t2 = s.r('12.02'), t3 = s.r('12.03');
    return 1.1 * sineIO(span(t, tCl - .1, t2 - .1)) + 1.68 * sineIO(span(t, t2 - .15, t2 + 1.1)) + .14 * span(t, t2 + 1.1, t3 + .6); };
  const S1 = { id: '12.01', out: { k: 'iris', lead: .5, dur: 1.0, c: (t, s) => [VP[0], VP[1], tunR(RZ[0], zc(t, s)) * .98], rim: GOLD.lit, pushA: .25 },
    draw(ctx, t, s) {
      const a = s.a, tCl = s.w('clock'), tFw = s.w('forward'), t2 = s.r('12.02'), tKe = s.w("keynes's"), tDl = s.w('deadline'), t12 = R['12.01'], tLo = Tm.G('getting louder');
      // ---- c08's last frame (louderScene) at t = a: the ground, the "?" and its sound rings, the caption
      K.ground(ctx, t, LGROUND);
      const settle = span(t, a + .1, a + .9), z = zc(t, s);
      louderQ(ctx, t, t13, { u: 1, rings: span(t, t13 + .3, t13 + 1.2) * (1 - settle), a: 1, noQ: true });
      caps(ctx, 'THE QUESTION IS GETTING LOUDER', 960, 846, span(t, tLo - .45, tLo + .05) * (1 - span(t, t12 + .3, t12 + .7)), { size: 30, col: GOLD.lit, align: 'center', spacing: .24 });
      // ---- the three year rings in depth (deep first), the far light 2050
      const fly = sineIO(span(t, tCl - .25, tFw + .7));
      for (let i = 2; i >= 0; i--) { const r = tunR(RZ[i], z), dr = span(t, tCl - .2 + (2 - i) * .12, tFw + .45 + (2 - i) * .12), lit = i === 0 ? span(t, t2 - .1, t2 + .5) : 0;
        yearRing(ctx, VP[0], VP[1], r, t, { draw: dr, lit, label: YRS[i], ang: [-.62, -Math.PI / 2, -2.52][i], la: 1 - span(t, s.b - .6, s.b - .3), a: i === 0 ? 1 : 1 - .45 * span(t, t2, t2 + .8) }); }
      // the "?" flies ahead: it becomes the far light (2050)
      const gr = tunR(ZG, z) * .12, qr = lerp(LQ[2], gr, fly);
      if (fly < 1) bubble(ctx, VP[0], lerp(LQ[1], VP[1], fly), qr, t, { u: 1, col: 'gold', text: fly < .55 ? '?' : '', glow: 1 + .4 * (1 - fly), seed: 13, tail: 2.3, a: 1 - span(fly, .75, 1) });
      const pt = span(fly, .55, 1); if (pt > 0) { halo(ctx, VP[0], VP[1], 60 + 20 * z, .7 * pt, QG.glow, QG.core); ctx.fillStyle = rgba(QG.core, pt); ctx.beginPath(); ctx.arc(VP[0], VP[1], 5.5, 0, TAU); ctx.fill();
        caps(ctx, '2050', VP[0], VP[1] + 34, pt * (1 - span(t, t2, t2 + .6)), { size: 16, col: GOLD.lit, align: 'center', spacing: .2 }); }
      // 12.02 the 2030 ring is here: KEYNES'S DEADLINE, the 1930 → 2030 line echoes inside it
      keynesLine(ctx, t, span(t, tKe - .5, tKe + .6));
      cap(ctx, "KEYNES'S DEADLINE", span(t, tKe - .2, tKe + .3), GOLD.lit, 32);
    } };

  // ================================================================ S2 2030: the room of honest machines
  const zoom2 = (t, s) => { const t4 = s.r('12.04'); return 1 + .035 * span(t, s.a, t4) + .32 * sineIO(span(t, t4 + .25, t4 + 1.55)); };
  const S2 = { id: '12.03', out: { k: 'iris', lead: .5, dur: 1.0, c: (t, s) => [WIN2[0], WIN2[1], WIN2[2] * zoom2(t, s)], rim: GOLD.lit, pushA: .3 },
    draw(ctx, t, s) {
      const a = s.a, tEv = s.w('every a.i.'), tSa = s.w('says what'), tCr = s.w('crisis'), tSt = s.w('standard'), tSm = s.w('smoke alarms'), t4 = s.r('12.04');
      ctx.save(); zoomAt(ctx, zoom2(t, s), WIN2[0], WIN2[1]);
      // the room: ceiling band, back wall, the round window, a long low counter, the floor
      ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#141d52'], [.6, '#101848'], [1, '#0a1036']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.fillStyle = '#1b2762'; ctx.fillRect(-W, -H, W * 3, H + 120); ctx.fillStyle = rgba(STEEL.lit, .25); ctx.fillRect(-W, 118, W * 3, 2);
      halo(ctx, 960, 470, 900, .18, '#8fa9e0', '#dfe8ff');
      // the window: a night sky and the next ring (2035)
      const wl = span(t, t4 - .1, t4 + .5);
      ctx.save(); ctx.beginPath(); ctx.arc(WIN2[0], WIN2[1], WIN2[2], 0, TAU); ctx.clip();
      ctx.fillStyle = lin(ctx, 0, WIN2[1] - WIN2[2], 0, WIN2[1] + WIN2[2], [[0, '#0a1030'], [1, mixHex('#1e2a6a', '#4a3a6a', wl)]]); ctx.fillRect(WIN2[0] - 100, WIN2[1] - 100, 200, 200);
      stars(ctx, 1203, 30, t, [WIN2[0] - 92, WIN2[1] - 92, 184, 184], .8);
      yearRing(ctx, WIN2[0], WIN2[1], 46, t, { lit: wl, a: .6 + .4 * wl });
      if (wl > 0) { halo(ctx, WIN2[0], WIN2[1], 90, .5 * wl, QG.glow, QG.core); caps(ctx, '2035', WIN2[0], WIN2[1] + 9, wl, { size: 24, col: GOLD.lit, align: 'center', spacing: .1 }); }
      ctx.restore();
      ctx.strokeStyle = '#0b1236'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(WIN2[0], WIN2[1], WIN2[2] + 4, 0, TAU); ctx.stroke();
      ctx.strokeStyle = rgba(STEEL.lit, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(WIN2[0], WIN2[1], WIN2[2] + 11, 0, TAU); ctx.stroke();
      ctx.fillStyle = '#0d1440'; ctx.fillRect(-W, 760, W * 3, H); ctx.fillStyle = rgba(INK.sub, .3); ctx.fillRect(-W, 760, W * 3, 2);
      ctx.fillStyle = '#1a2560'; ctx.fillRect(240, 628, 1440, 132); ctx.fillStyle = rgba(STEEL.lit, .35); ctx.fillRect(240, 628, 1440, 3);
      // the discs on slim stands, each with its tag
      DX2.forEach((x, i) => { const k = span(t, tEv - .5 + i * .1, tEv + .1 + i * .1); if (k <= 0) return; const y = DY2 + (1 - expoOut(k)) * 30;
        ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.fillStyle = '#2a3a74'; ctx.fillRect(x - 3, y + 30, 6, 628 - y - 30); ctx.fillStyle = '#2a3a74'; ctx.fillRect(x - 24, 622, 48, 8); ctx.restore();
        machine(ctx, x, y, 34, t, { think: .35, a: clamp(k * 2) });
        machineTag(ctx, x, 664, span(t, tSa - .3 + i * .16, tSa + .35 + i * .16), t); });
      // the crisis protocol: one puck on the ceiling (over the middle disc), then one over every disc, blinking together
      const p0 = span(t, tCr - .45, tCr + .2), all = span(t, tSt - .35, tSm + .2), blink = .5 + .5 * Math.sin((t - tSt) * 5.2);
      DX2.forEach((x, i) => { const d = Math.abs(i - 2), u = i === 2 ? p0 : span(all, (d - 1) * .25, (d - 1) * .25 + .45); if (u <= 0) return;
        alarm(ctx, x, 150 - (1 - expoOut(u)) * 40, i === 2 ? 1 : .9, t, { a: clamp(u * 2), on: span(t, tCr, tCr + .4), blink: t > tSt ? blink : 1 }); });
      caps(ctx, 'CRISIS PROTOCOL', 960 + 64, 160, span(t, tCr - .1, tCr + .4) * (1 - span(all, 0, .3)), { size: 18, col: STEEL.lit, spacing: .2 });
      ctx.restore();
      cap(ctx, 'EVERY A.I. SAYS WHAT IT IS', span(t, tSa - .3, tSa + .2) * fadeOut(t, tCr - .45, .3));
      cap(ctx, 'AS STANDARD AS SMOKE ALARMS', span(t, tSt - .2, tSt + .3) * fadeOut(t, t4 - .3, .3), STEEL.lit);
    } };

  // ================================================================ S3 2035: the public council
  const zoom3 = (t, s) => { const t6 = s.r('12.06'); return 1 + .025 * span(t, s.a, t6) + .3 * sineIO(span(t, t6 + .2, t6 + 1.45)); };
  const S3 = { id: '12.05', out: { k: 'iris', lead: .5, dur: 1.0, c: (t, s) => [RING3[0], RING3[1], RING3[2] * zoom3(t, s)], rim: GOLD.lit, pushA: .3 },
    draw(ctx, t, s) {
      const a = s.a, tLab = s.w('big lab'), tPu = s.w('public council'), tBe = s.w('believers'), tSe = s.w('secrecy'), t6 = s.r('12.06');
      ctx.save(); zoomAt(ctx, zoom3(t, s), RING3[0], RING3[1]);
      ctx.fillStyle = lin(ctx, 0, 0, 0, 470, [[0, '#070b26'], [1, '#1c2a66']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      stars(ctx, 1305, 80, t, [0, 0, W, 300], .6);
      ctx.fillStyle = '#121c4c'; ctx.fillRect(-W, 456, W * 3, H * 2);
      // the ring of 2040 in the sky
      const rl = span(t, t6 - .1, t6 + .5);
      yearRing(ctx, RING3[0], RING3[1], RING3[2], t, { lit: rl, a: .55 + .45 * rl });
      if (rl > 0) { halo(ctx, RING3[0], RING3[1], 120, .5 * rl, QG.glow, QG.core); caps(ctx, '2040', RING3[0], RING3[1] + 9, rl, { size: 26, col: GOLD.lit, align: 'center', spacing: .1 }); }
      // the lab: a glass tower behind the square's houses, its disc on top
      const lab = officeBlock(ctx, LAB3[0], LAB3[1], LAB3[2], LAB3[3], t, { grow: 1, a: .95 });
      caps(ctx, 'THE LAB', LAB3[0] - LAB3[2] / 2 - 18, LAB3[1] - LAB3[3] + 34, span(t, tLab - .3, tLab + .2), { size: 18, col: STEEL.lit, align: 'right', spacing: .24 });
      // the round table of 8.03 out in the square, seen wide: the walls fold open
      const c = cam3(.26, 130, 960 + 8 * Math.sin(t * .21), 720); c.F *= 1 + .035 * span(t, a - .5, t6);
      square3(ctx, t, c, { sq: 1, tilt: 1, theta: sineIO(span(t, tPu - .4, tPu + .9)), wallA: 1, e: 1, glow: 1, arrive: arrived });
      // a dotted line: the lab's disc → the table (the lab answers to the council)
      const ln = span(t, tPu + .2, tPu + 1.3); if (ln > 0 && lab) { const [tx, ty] = P3(c, 0, .5, 0), p0 = lab.top, p1 = [tx + 30, ty - 20], cp = [lerp(p0[0], p1[0], .3), Math.min(p0[1], p1[1]) - 40];
        ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 3; ctx.setLineDash([3, 12]); ctx.lineCap = 'round'; ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(...p0);
        const n = 40, e = sineIO(ln); for (let k = 1; k <= n; k++) { const q = e * k / n, x = (1 - q) ** 2 * p0[0] + 2 * (1 - q) * q * cp[0] + q * q * p1[0], y = (1 - q) ** 2 * p0[1] + 2 * (1 - q) * q * cp[1] + q * q * p1[1]; ctx.lineTo(x, y); } ctx.stroke(); ctx.restore(); }
      ctx.restore();
      cap(ctx, 'A PUBLIC COUNCIL', span(t, tPu - .25, tPu + .25) * fadeOut(t, tBe - .55, .3), GOLD.lit, 32);
      cap(ctx, 'BELIEVERS AND NON-BELIEVERS', span(t, tBe - .2, tBe + .3) * fadeOut(t, tSe - .55, .3));
      cap(ctx, 'NO SECRECY', span(t, tSe - .3, tSe + .1) * fadeOut(t, t6 - .3, .3), GOLD.lit, 34);
    } };

  // ================================================================ S4 2040: the city of quiet places
  const S4 = { id: '12.07', out: { k: 'pull', lead: .5, dur: 1.05, win: PAGE, ease: sineIO, radius: 8 },
    draw(ctx, t, s) {
      const a = s.a, tPl = s.w('places built'), tSi = s.w('silence'), tGo = s.w('good a.i.'), tLa = s.w('major language'), tTr = s.w('tradition'), t13 = s.r('13.01');
      city2040(ctx, t, { z: 1.07 - .07 * span(t, a - .5, t13), p0: span(t, tPl - .35, tPl + .35), p1: span(t, tPl - .05, tPl + .6), dark: span(t, tSi - .4, tSi + .6), langs: span(t, tGo - .4, tTr + .4) });
      caps(ctx, 'A GARDEN', 360, 505, span(t, tPl - .2, tPl + .3) * fadeOut(t, tGo - .3, .4), { size: 20, col: GOLD.lit, align: 'center', spacing: .24 });
      caps(ctx, 'A HALL OF SILENCE', 830, 462, span(t, tPl + .1, tPl + .6) * fadeOut(t, tGo - .3, .4), { size: 20, col: GOLD.lit, align: 'center', spacing: .24 });
      caps(ctx, 'A DARK-SKY PARK', 1600, 540, span(t, tSi - .2, tSi + .3) * fadeOut(t, tGo - .3, .4), { size: 20, col: GOLD.lit, align: 'center', spacing: .24 });
      cap(ctx, 'PLACES BUILT FOR SILENCE', span(t, tPl - .25, tPl + .25) * fadeOut(t, tGo - .45, .3), GOLD.lit);
      cap(ctx, 'GOOD A.I. IN EVERY MAJOR LANGUAGE AND TRADITION', span(t, tGo - .15, tGo + .35) * fadeOut(t, t13 - .4, .3), P.cream, 28);
    } };

  // ================================================================ S5 TODAY: the calendar → JULY 1, 2027 → the report → the three stones
  const S5 = { id: '13.01', out: { k: 'iris', lead: .5, dur: 1.0, c: [STONES[0][0], STONES[0][1], 46], rim: GOLD.lit, pushA: .3 },
    draw(ctx, t, s) {
      const a = s.a, tCa = s.w('calendar'), t2 = s.r('13.02'), tIs = s.w('this is') + .2, tJu = s.w('july'), tFi = s.w('first,'), t3 = s.r('13.03'), tRe = s.w('reports'), tCal = s.w("california's"),
        tCh = s.w('chatbots'), tRef = s.w('referred'), tHe = s.w('help.'), t4 = s.r('13.04'), tSt = s.w('three steps'), tLaw = s.w('no law');
      K.ground(ctx, t, { glow: [960, 440, 950, .26], stars: 0, col: '#2a3a7a' });
      // the page moves left for the report (13.03) and sinks away for the stones (13.04)
      const left = sineIO(span(t, t3 - .2, t3 + .8)), away = span(t, t4 - .55, t4 + .3), dy = 1150 * away * away;
      const [px, py, pw, ph] = PAGE, sc = lerp(1, .82, left), cx = lerp(px + pw / 2, 560, left), cy = py + ph / 2;
      ctx.save(); ctx.globalAlpha *= 1 - span(away, .75, 1); ctx.translate(0, dy); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-(px + pw / 2), -cy);
      // 13.02 the pages flip up over the binding, month by month: DECEMBER 2026 → JULY 2027
      const fl = span(t, tIs, tJu + .05) * 7, cur = Math.min(7, Math.floor(fl)), fr = cur < 7 ? fl - cur : 0;
      const mOf = (k) => [k === 0 ? 2026 : 2027, k === 0 ? 11 : k - 1], circ = span(t, tFi - .25, tFi + .55);
      let cell = null;
      if (cur >= 7) cell = calPage(ctx, px, py, pw, ph, 2027, 6, t, { circle: circ, mark: 1 });
      else { const [yN, mN] = mOf(cur + 1), [yC, mC] = mOf(cur), k = Math.cos(Math.PI * fr);
        if (fr > 0) calPage(ctx, px, py, pw, ph, yN, mN, t, {});
        ctx.save(); ctx.translate(0, py); ctx.scale(1, (k >= 0 ? 1 : -1) * Math.max(.015, Math.abs(k))); ctx.translate(0, -py);
        if (k >= 0) calPage(ctx, px, py, pw, ph, yC, mC, t, {}); else { ctx.fillStyle = mixHex(PAPERB, '#cdbf9c', .6); ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 8); ctx.fill(); }
        ctx.restore(); }
      // the gold circle round the 1st (drawn by hand) + its glow
      if (cell && circ > 0) { const [ccx, ccy, cw2, ch2] = cell, e = sineIO(circ); halo(ctx, ccx, ccy, 150, .55 * Math.sin(Math.PI * Math.min(1, circ * 1.4)) + .25 * circ, QG.glow, QG.core);
        ctx.strokeStyle = GOLD.base; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(ccx, ccy, cw2 * .46, ch2 * .5, -.08, -1.9, -1.9 + TAU * 1.06 * e); ctx.stroke(); }
      ctx.restore();
      cap(ctx, 'NONE OF THAT IS ON A CALENDAR', span(t, tCa - .5, tCa) * fadeOut(t, tIs - .25, .3));
      big(ctx, [['July 1, 2027', .9]], 960, 846, 62, span(t, tJu - .1, tJu + .45) * fadeOut(t, t3 - .2, .35), { align: 'center' });
      // 13.03 the report sheet: SB 243 · first annual reports · referrals to help (empty dashed bars: no data yet)
      const ru = span(t, t3 - .1, t3 + .7) * (1 - span(t, t4 - .2, t4 + .3));
      const bars = [0, 1, 2].map((i) => ({ x: REP[0] + 90 + i * 160, base: REP[1] + 400 }));
      if (ru > 0) { const e = expoOut(ru), [rx, ry, rw, rh] = REP, ox = (1 - e) * 120; ctx.save(); ctx.globalAlpha *= clamp(ru * 2); ctx.translate(ox, 0);
        ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(rx + 10, ry + 14, rw, rh, 8); ctx.fill();
        ctx.fillStyle = CREAM; ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 8); ctx.fill();
        T(ctx, 'SB 243', rx + 40, ry + 66, { size: 40, serif: true, col: INKB });
        T(ctx, 'FIRST ANNUAL REPORTS', rx + 40, ry + 104, { size: 20, weight: 700, col: INKB, spacing: .14, a: span(t, tRe - .3, tRe + .2) });
        T(ctx, 'HOW OFTEN CHATBOTS REFERRED PEOPLE TO HELP', rx + 40, ry + 140, { size: 15, weight: 700, col: rgba(INKB, .65), spacing: .1, a: span(t, tRef - .4, tRef + .1) });
        ctx.strokeStyle = rgba(INKB, .4); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rx + 50, ry + 400); ctx.lineTo(rx + rw - 50, ry + 400); ctx.stroke();
        bars.forEach((b, i) => { const k = span(t, tCh - .3 + i * .15, tCh + .3 + i * .15); if (k <= 0) return; const hh = 200 * expoOut(k);
          ctx.save(); ctx.strokeStyle = rgba(INKB, .55); ctx.setLineDash([8, 7]); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(b.x - 50, ry + 400 - hh, 100, hh, [6, 6, 0, 0]); ctx.stroke(); ctx.restore();
          T(ctx, '?', b.x, ry + 400 - hh / 2 + 14, { size: 40, serif: true, col: rgba(INKB, .35), align: 'center', a: k }); });
        T(ctx, 'NO DATA YET', rx + rw / 2, ry + 436, { size: 15, weight: 700, col: rgba(INKB, .55), align: 'center', spacing: .16, a: span(t, tHe - .3, tHe + .2) });
        T(ctx, 'THE STATE POSTS THE DATA ONLINE', rx + rw / 2, ry + 480, { size: 17, weight: 700, col: INKB, align: 'center', spacing: .12, a: span(t, tHe, tHe + .5) });
        ctx.restore(); }
      source(ctx, 'CALIFORNIA SB 243 · FIRST ANNUAL REPORTS DUE JULY 1, 2027 · THE STATE POSTS THE DATA ONLINE', span(t, t3 + .25, t3 + .75) * fadeOut(t, t4 - .3, .3));
      // 13.04 the three empty bars fall out of the sheet and land as three stepping stones
      const fall = span(t, t4 - .25, t4 + 1.0);
      if (fall > 0) STONES.forEach(([sx, sy], i) => { const k = clamp((fall - i * .12) / .7), e = k < 1 ? k * k : 1, b = bars[i], x0 = b.x + 0, y0 = REP[1] + 300;
        const x = lerp(x0, sx, sineIO(k)), y = lerp(y0, sy, e), land = span(k, .92, 1), sq = 1 - .25 * Math.sin(Math.PI * land);
        if (k < .92) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.setLineDash([8, 7]); ctx.lineWidth = 2.5; ctx.translate(x, y); ctx.rotate(k * (i - 1) * .6); ctx.beginPath(); ctx.roundRect(-50 + 50 * k * .5, -100 * (1 - k), 100 - 50 * k, 200 * (1 - k) + 30 * k, 6); ctx.stroke(); ctx.restore(); }
        else { ctx.save(); ctx.translate(x, y); ctx.scale(1, sq); ctx.translate(-x, -y); stone(ctx, x, y, 1, t, { a: 1, glow: i === 0 ? span(t, t4 + 1.0, t4 + 1.8) : .15, n: i + 1, na: span(t, t4 + .7 + i * .15, t4 + 1.1 + i * .15) }); ctx.restore(); } });
      big(ctx, [['3 steps', .9], [' · no law needed.', 0]], 960, 420, 72, span(t, tSt - .25, tSt + .35), { align: 'center' });
    } };

  // ================================================================ S6 1 · the awe walk
  const S6 = { id: '13.05', out: { k: 'slide', lead: .45, dur: .9, dir: -1 },
    draw(ctx, t, s) {
      const a = s.a, tFi = s.w('fifteen-minute'), tLo = s.w('looking'), tBi = s.w('bigger than'), tSt = s.w('a study'), tJo = s.w('joy'), tDi = s.w('distress'), b = R['13.06'];
      const tilt = sineIO(span(t, tLo - .3, tBi + .9)) * (1 - .4 * span(t, tSt, b));
      // the big dusk sky (the camera tilts up a little as you look up: the land sinks, more sky, the first stars)
      ctx.save(); ctx.translate(0, 100 * tilt);
      ctx.fillStyle = lin(ctx, 0, -420, 0, 650, [[0, '#050822'], [.45, '#141e5a'], [.8, '#4a3a78'], [1, '#e2a868']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      stars(ctx, 1351, 160, t, [0, -420, W, 900], .3 + .6 * tilt);
      halo(ctx, 1380, 640, 900, .35, '#ffb86a', '#fff1c8');
      // high thin clouds lit gold from below
      const cr = prng(1352); for (let i = 0; i < 9; i++) { const cx = ((cr() * 2200 + t * (6 + cr() * 6)) % 2400) - 240, cy = 60 + cr() * 330, w = 220 + cr() * 360;
        ctx.fillStyle = rgba(mixHex('#ffcf8a', '#a88fc0', cr()), .1 + .08 * cr()); ctx.beginPath(); ctx.ellipse(cx, cy, w, 10 + cr() * 10, 0, 0, TAU); ctx.fill(); }
      // a far mountain range, lit from behind (the something bigger than you)
      const mr = prng(1353), MX = []; for (let x = -80; x <= 2000; x += 60) MX.push([x, 560 - 70 * Math.abs(Math.sin(x * .0042 + 1.3)) - 40 * mr() - 30 * Math.exp(-(((x - 1180) / 260) ** 2))]);
      ctx.fillStyle = mixHex('#3a3474', '#5a4a86', .3); ctx.beginPath(); ctx.moveTo(-80, 700); MX.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(2000, 700); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba('#ffcf8a', .35); ctx.lineWidth = 2; ctx.beginPath(); MX.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
      // the meadow: a long low hill line
      ctx.fillStyle = '#0b1236'; ctx.beginPath(); ctx.moveTo(-60, 650); ctx.bezierCurveTo(500, 620, 1200, 660, 1980, 632); ctx.lineTo(1980, H + 200); ctx.lineTo(-60, H + 200); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba(P.halo0, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-60, 650); ctx.bezierCurveTo(500, 620, 1200, 660, 1980, 632); ctx.stroke();
      // you: a slow walk along the line, looking up
      const tr = track(t, [[a - .3, b + .8, 1260]], 560, 1), yg = (x) => { const u = (x + 60) / 2040; return (1 - u) ** 3 * 650 + 3 * (1 - u) ** 2 * u * 620 + 3 * (1 - u) * u * u * 660 + u ** 3 * 632; };
      tr.wk = 1; ctx.save(); you101(ctx, tr.x, yg(tr.x) + 4, 150, { dir: 1, pose: 'walk', walk: tr.ph * .9, look: .2 + .7 * tilt, light: 1, back: .45 }); ctx.restore();
      ctx.restore();
      caps(ctx, 'STEP 1', 960, 190, span(t, a + .2, a + .7) * fadeOut(t, tLo - .2, .4), { size: 22, col: GOLD.lit, align: 'center', spacing: .4 });
      cap(ctx, '1 · A 15-MINUTE WALK EACH WEEK', span(t, tFi - .2, tFi + .3) * fadeOut(t, tSt - .75, .3), GOLD.lit);
      cap(ctx, 'STUDY: MORE JOY, LESS DISTRESS', span(t, tJo - .3, tJo + .2) * fadeOut(t, b - .3, .3), P.cream);
      source(ctx, '"AWE WALKS" · STURM ET AL., EMOTION, 2020 · 60 OLDER ADULTS · 15 MINUTES A WEEK FOR 8 WEEKS', span(t, tSt - .35, tSt + .15) * fadeOut(t, tJo - .7, .3));
    } };

  // ================================================================ S7 2 · a week of screens: Sunday goes dark and is guarded
  const SD = SCR(6), SWIN = [SD[0], SD[1], SD[2], SD[3]];
  const S7 = { id: '13.06', out: { k: 'portal', lead: .5, dur: 1.05, ease: sineIO, win: SWIN, radius: 12 },
    draw(ctx, t, s) {
      const a = s.a, tWo = s.w('without a'), tGu = s.w('guard the'), b = R['13.07'];
      K.ground(ctx, t, { glow: [960, 420, 950, .22], stars: 0, col: '#2a3a7a' });
      const off = span(t, tWo - .1, tWo + .5), gd = span(t, tGu - .3, tGu + .4);
      for (let i = 0; i < 7; i++) { const [x, y, w, h] = SCR(i), k = span(t, a - .3 + i * .06, a + .3 + i * .06); if (k <= 0) continue; const yy = y + (1 - expoOut(k)) * 40;
        if (i === 6 && gd > 0) { halo(ctx, x + w / 2, yy + h / 2, 320, .5 * gd, GOLD.base, GOLD.core); }
        screenFeed(ctx, x, yy, w, h, t, { a: clamp(k * 2), off: i === 6 ? off : 0, scroll: t * 60 + i * 23 });
        if (i === 6 && gd > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .9 * gd); ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x - 18, yy - 18, w + 36, h + 36, 24); ctx.stroke(); ctx.restore(); }
        caps(ctx, DAYS[i], x + w / 2, yy + h + 52, k, { size: 20, col: i === 6 ? mixHex(P.cream, GOLD.lit, off) : P.cream, align: 'center', spacing: .2 }); }
      caps(ctx, 'STEP 2', 960, 190, span(t, a + .2, a + .7) * fadeOut(t, tGu - .2, .4), { size: 22, col: GOLD.lit, align: 'center', spacing: .4 });
      cap(ctx, '2 · ONE DAY A WEEK WITHOUT A SCREEN', span(t, a + .2, a + .7), GOLD.lit);
    } };

  // ================================================================ S8 3 · take it to a person → "I don't know either."
  const S8 = { id: '13.07', out: { k: 'iris', lead: .5, dur: 1.0, c: [SPOT.iris14[0], SPOT.iris14[1], 14], rim: GOLD.lit },   // the hole opens in the middle of the bubble (r0 14: no pop)
    draw(ctx, t, s) {
      const a = s.a, tBq = s.w('big question'), tTa = s.w('take it'), tPe = s.w('a person,'), tMa = s.w('machine.'), t8 = s.r('13.08'), tSay = s.w('can say'), tDk = s.w('"i don'), tEi = s.w('either.');
      K.ground(ctx, t, { glow: [960, 420, 900, .28], stars: 22, seed: 137, col: '#4a3a6a' });
      ctx.fillStyle = rgba(INK.sub, .3); ctx.fillRect(220, 760, 1480, 2);
      // the quiet disc on a shelf (right): it is there, it stays calm
      const dA = span(t, a - .2, a + .5), dDim = span(t, tMa - .4, tMa + .4);
      ctx.save(); ctx.globalAlpha *= dA; ctx.fillStyle = '#1a2560'; ctx.fillRect(1500, 600, 200, 12); ctx.restore();
      machine(ctx, 1600, 560, 26, t, { think: .1, a: dA * (1 - .45 * dDim) });
      // you (yellow) and a friend; you turn to them and hand the question over
      const turn = span(t, tTa - .4, tTa + .2), hold = span(t, tBq - .3, tBq + .3);
      const yh = you101(ctx, 760, 760, 300, { dir: 1, look: lerp(.25, .1, turn), light: 1, back: .35, armR: [lerp(.2, .95, hold), lerp(.1, 1.9, hold)], armL: [lerp(-.2, .8, hold), lerp(-.1, 1.8, hold)] });
      person(ctx, 1160, 760, 290, { dir: -1, look: .12 + .05 * Math.sin(t * .7), light: -1, back: .5, rim: GOLD.lit, long: false, armR: [lerp(.2, .7, span(t, tPe - .2, tPe + .4)), lerp(.1, 1.6, span(t, tPe - .2, tPe + .4))] });
      // the golden "?": in your hands → between you → it rises and becomes the round shared bubble
      const qIn = span(t, tBq - .35, tBq + .25), give = sineIO(span(t, tTa - .2, tPe + .4)), up = sineIO(span(t, t8 - .1, tDk - .1)), tx = span(t, tDk - .2, tEi + .2);
      if (qIn > 0) { const hx = yh && yh.R ? (yh.R[0] + (yh.L ? yh.L[0] : yh.R[0])) / 2 + 40 : 840, hy = yh && yh.R ? Math.min(yh.R[1], yh.L ? yh.L[1] : yh.R[1]) - 60 : 560;
        let x = lerp(hx, 960, give), y = lerp(hy, 520, give), r = lerp(52, 70, give);
        x = lerp(x, SPOT.iris14[0], up); y = lerp(y, SPOT.iris14[1], up); r = lerp(r, SPOT.iris14[2] * .86, up);
        bubble(ctx, x, y, r, t, { u: qIn, col: 'gold', text: tx > .5 ? '' : '?', lines: tx > .5 ? ["I don't know", 'either.'] : null, tail: up > .5 ? null : 2.3, glow: 1, seed: 21, size: tx > .5 ? 34 : undefined });
        if (tx > 0 && tx < 1) { const f = Math.sin(Math.PI * tx); halo(ctx, x, y, r * 2, .35 * f, QG.glow, QG.core); } }
      caps(ctx, 'STEP 3', 960, 190, span(t, a + .2, a + .7) * fadeOut(t, tTa - .2, .4), { size: 22, col: GOLD.lit, align: 'center', spacing: .4 });
      cap(ctx, '3 · TAKE IT TO A PERSON', span(t, tTa - .2, tTa + .3) * fadeOut(t, t8 - .3, .3), GOLD.lit);
    } };
  return [S1, S2, S3, S4, S5, S6, S7, S8];
}
