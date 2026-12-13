// Film 95 · c02 SWITCH 1 (1.01–1.16, B1; docs/shots.md, docs/BRIEF-builders.md §6).
// S1 '1.01' THE KITCHEN TABLE (inside the tablet portal of c01): the SWITCH 1 card beside the lever · 1.02 wider: child, mother, older man,
//    HOMEWORK · ADVICE · COMPANY float into the assistant's disc · 1.03 the lever's tag WHO DOES IT WORK FOR?, arrows YOU · SOMEONE ELSE
//                                                                         carrier: PORTAL into the tag →
// S2 '1.04' DARON ACEMOGLU name card + NOTHING TO SELL HERE → it slides into the speaker plate of quote card K4
//                                                                         carrier: the camera tilts down to the blueprints (fn) →
// S3 '1.05' TWO BLUEPRINTS: HELPS, THEN LETS YOU GO (a line out through an open door) · 1.06 LIVES OFF YOUR HOURS (a thread winds a spool)
//                                                                         carrier: PORTAL into the right blueprint's screen →
// S4 '1.07' THE CHAT WINDOW (rebuilt, no logo): the AD slot slides in; card CHATGPT · ADS TEST SINCE 9 FEB 2026
//                                                                         carrier: PULL: the chat shrinks into an ad tile of the feed →
// S5 '1.08' THE ENDLESS FEED: SOCIAL MEDIA · 1.09 the evening hours drain into it        carrier: pan (the feed moves on) →
// S6 '1.10' THE LEVER, big: WHO THROWS IT?                                carrier: PORTAL into the grip →
// S7 '1.11' ASSISTANT SETTINGS: your yellow hand flips one, TONIGHT · 1.12 the panel's frame becomes the coast of Australia, MINIMUM AGE 16 ·
//    1.13 the tag grows into the rule card: NO ADS IN A CONVERSATION WHERE PEOPLE OPEN UP     carrier: tilt (fn) →
// S8 '1.14' THE GOAL DIAL in your hand: THE USER SETS THE GOAL · 1.15 the company block dims · 1.16 the state building dims
//    hand-over to c03: IRIS out of the dial into the close-up of lever 1 (PRICE TAG 1).
import * as K from '../lib/f95_kit.mjs';
import * as B from '../lib/f95_b1.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, measure, GOLD, CYAN, INK, KT, NIGHT, STEEL, PAPER } = K;
const { sayLine, zoomAt, zr, zp } = B;

// a small cream tag hanging from a point (the lever's question tag)
function qTag(ctx, t, x, y, text, u) {
  if (u <= 0) return null; const e = expoOut(u), w = K.capsW(text, 20, .14) + 44, h = 54, ang = .12 * (1 - e) * Math.sin(u * 12) + .03 * Math.sin(t * 1.2);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x, y); ctx.rotate(ang);
  ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 40); ctx.stroke();
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 6, 46, w, h, 8); ctx.fill();
  ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(-w / 2, 40, w, h, 8); ctx.fill();
  K.T(ctx, text, 0, 74, { size: 20, weight: 700, col: PAPER.ink, align: 'center', spacing: .14 });
  ctx.restore(); return [x - w / 2, y + 40, w, h];
}
// an arrow with a head from p to q, drawn u 0..1
function arrow(ctx, p, q, u, col, w = 4) {
  if (u <= 0) return; const e = expoOut(u), x = lerp(p[0], q[0], e), y = lerp(p[1], q[1], e), a = Math.atan2(q[1] - p[1], q[0] - p[0]);
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(x, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14); ctx.lineTo(x + Math.cos(a + 2.5) * 16, y + Math.sin(a + 2.5) * 16); ctx.lineTo(x + Math.cos(a - 2.5) * 16, y + Math.sin(a - 2.5) * 16); ctx.closePath(); ctx.fill(); ctx.restore();
}
// a blueprint person (line drawing, upright) at (x, y) feet, height h
function bpPerson(ctx, x, y, h, col) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y - h * .88, h * .1, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - h * .16, y); ctx.lineTo(x - h * .17, y - h * .55); ctx.quadraticCurveTo(x - h * .16, y - h * .74, x, y - h * .75); ctx.quadraticCurveTo(x + h * .16, y - h * .74, x + h * .17, y - h * .55); ctx.lineTo(x + h * .16, y); ctx.stroke(); ctx.restore();
}
function bpScreen(ctx, x, y, w, h, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h); ctx.beginPath(); ctx.moveTo(x + w / 2, y + h); ctx.lineTo(x + w / 2, y + h + 30); ctx.moveTo(x + w / 2 - 40, y + h + 30); ctx.lineTo(x + w / 2 + 40, y + h + 30); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, h * .2, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, h * .32, 0, 7); ctx.setLineDash([4, 6]); ctx.stroke(); ctx.restore(); }
// a blueprint sheet [x, y, w, h], u 0..1 (rolls open), dim 0..1
function sheet(ctx, t, x, y, w, h, u, title, dim = 0) {
  if (u <= 0) return; const hh = h * sineIO(u);
  ctx.save(); ctx.globalAlpha *= 1 - .6 * dim; ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(x + 10, y + 14, w, hh);
  ctx.fillStyle = lin2(ctx, y, hh); ctx.fillRect(x, y, w, hh); ctx.beginPath(); ctx.rect(x, y, w, hh); ctx.clip();
  ctx.strokeStyle = rgba(CYAN.body, .09); ctx.lineWidth = 1; for (let gx = x; gx < x + w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); } for (let gy = y; gy < y + h; gy += 32) { ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); }
  ctx.strokeStyle = rgba(P.cream, .35); ctx.strokeRect(x + 14, y + 14, w - 28, h - 28);
  caps(ctx, title, x + 36, y + 58, 1, { size: 17, col: INK.sub, spacing: .22 });
  ctx.restore();
}
const lin2 = (ctx, y, h) => K.lin(ctx, 0, y, 0, y + h, [[0, mixHex(NIGHT.c, CYAN.deep, .22)], [1, mixHex(NIGHT.a, CYAN.deep, .12)]]);

export default async function c02(Tm, R) {
  // ================================================================ S1 the kitchen table: switch 1
  // camera: close on the lever at 1.01, wider at 1.02, a slow push toward the lever at 1.03
  const camZ = (t, s) => { const w = sineIO(span(t, s.r('1.02') - .3, s.r('1.02') + 1.4)), p = sineIO(span(t, s.r('1.03') - .2, s.r('1.04') + .6)); return { z: lerp(1.28, 1.0, w) + .1 * p, fx: lerp(1180, 960, w) + 220 * p, fy: lerp(600, 560, w) + 60 * p }; };
  const S1 = { id: '1.01', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, radius: 8, win: () => S1.tag || [1100, 640, 300, 60] },
    draw(ctx, t, s) {
      const c = camZ(t, s), t2 = s.r('1.02'), tH = s.w('homework'), tA = s.w('advice'), tC = s.w('company'), t3 = s.r('1.03'), tW = s.w('who it works');
      ctx.save(); zoomAt(ctx, c.z, c.fx, c.fy);
      const ppl = span(t, t2 - .2, t2 + .9);
      const r = K.kitchenTable(ctx, t, { cam: { x: K.drift(t, 5, 2), y: K.drift(t, 2, 5) }, you: { look: .1 }, people: ppl > 0 ? ['child', 'mother', 'elder'] : [], tablet: 1,
        lever: { throw: 0, lit: .6 + .4 * span(t, t3 - .2, t3 + .4) } });
      // the family's devices: the child's homework sheet, the mother's phone, the older man's speaker (cyan = A.I.)
      if (ppl > 0) { ctx.save(); ctx.globalAlpha *= ppl;
        ctx.save(); ctx.translate(560, KT.top + 10); ctx.rotate(.08); ctx.fillStyle = PAPER.body; ctx.fillRect(-46, -14, 92, 26); ctx.fillStyle = rgba(PAPER.ink2, .6); for (let i = 0; i < 3; i++) ctx.fillRect(-36, -8 + i * 7, 60, 2); ctx.restore();
        ctx.fillStyle = mixHex(NIGHT.a, CYAN.body, .8); ctx.fillRect(760, KT.top - 120, 14, 24); K.halo(ctx, 767, KT.top - 108, 30, .5, rgba(CYAN.body, 1), CYAN.core);
        ctx.fillStyle = mixHex(NIGHT.d, CYAN.deep, .5); ctx.beginPath(); ctx.roundRect(1500, KT.top - 46, 34, 46, 8); ctx.fill(); ctx.fillStyle = rgba(CYAN.body, .8); ctx.fillRect(1506, KT.top - 40, 22, 4); K.halo(ctx, 1517, KT.top - 38, 30, .4, rgba(CYAN.body, 1), CYAN.core);
        ctx.restore(); }
      // three bubbles rise from the three people and float into the assistant's disc
      const disc = [KT.tablet[0] + KT.tablet[2] / 2, KT.tablet[1] + KT.tablet[3] / 2];
      [['HOMEWORK', tH, [560, 600]], ['ADVICE', tA, [740, 520]], ['COMPANY', tC, [1520, 560]]].forEach(([lab, tw, p0], i) => {
        const u = span(t, tw - .15, tw + .35), f = sineIO(span(t, tC + .5 + i * .12, tC + 1.3 + i * .12)); if (u <= 0 || f >= 1) return;
        const hy = p0[1] - 110 * expoOut(u), x = lerp(p0[0], disc[0], f), y = lerp(hy, disc[1], f), sc = 1 - .8 * f, w = K.capsW(lab, 18, .16) + 36;
        ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (1 - span(f, .8, 1)); ctx.translate(x, y); ctx.scale(sc, sc);
        ctx.fillStyle = rgba(mixHex(NIGHT.d, CYAN.deep, .5), .95); ctx.beginPath(); ctx.roundRect(-w / 2, -24, w, 48, 24); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .7); ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-8, 22); ctx.lineTo(0, 36); ctx.lineTo(8, 22); ctx.fill();
        K.T(ctx, lab, 0, 7, { size: 18, weight: 600, col: CYAN.core, align: 'center', spacing: .16 }); ctx.restore();
      });
      // 1.03 the two arrows from the disc: YOU · SOMEONE ELSE
      const a3 = span(t, tW - .3, tW + .3);
      arrow(ctx, [disc[0] + 60, disc[1] - 30], [1360, 520], a3, rgba(GOLD.lit, .9));
      arrow(ctx, [disc[0] - 60, disc[1] - 30], [700, 380], span(t, tW, tW + .6), rgba(STEEL.lit, .8));
      caps(ctx, 'YOU', 1380, 500, a3, { size: 22, col: GOLD.lit, spacing: .24 });
      caps(ctx, 'SOMEONE ELSE', 690, 360, span(t, tW + .1, tW + .6), { size: 22, col: STEEL.lit, align: 'right', spacing: .24 });
      const g = r.lever || [1200, 640];
      const tg = qTag(ctx, t, g[0], g[1], 'WHO DOES IT WORK FOR?', span(t, t3 - .2, t3 + .5));
      ctx.restore();
      if (tg) S1.tag = zr(tg, c.z, c.fx, c.fy);
      // the switch card (1.01): left of the lever, folds away as the table widens
      K.switchCard(ctx, t, { n: 1, x: 150, y: 210, w: 760, u: span(t, s.a - .2, s.a + .9), out: span(t, t2 + .2, t2 + .8) });
    } };

  // ================================================================ S2 Acemoglu → quote card K4
  const Q4 = { size: 74, y: 440 };
  const S2 = { id: '1.04', out: { k: 'fn', lead: .35, dur: 1.0, fn: B.tiltFn(1) },
    draw(ctx, t, s) {
      const q = s.T.quote('K4'), tN = s.w('nothing to sell'), z = B.breathe(t, s, .03);
      ctx.save(); zoomAt(ctx, z, 960, 520); K.ground(ctx, t, { glow: [700, 480, 900, .4], stars: 40 }); ctx.restore();
      // the name card moves into the quote's speaker plate (same place, same size) just before the quote starts
      const m = sineIO(span(t, q.start - 1.0, q.start - .25)), qu = span(t, q.start - .45, q.start), py = Q4.y - Q4.size * .2;
      const nx = lerp(560, 170, m), ny = lerp(470, py, m), ns = lerp(92, 50, m), na = 1 - span(t, q.start - .3, q.start - .05);
      if (na > 0) { ctx.save(); ctx.globalAlpha *= na; ctx.fillStyle = rgba(GOLD.lit, rise(span(t, s.a - .2, s.a + .5))); ctx.fillRect(nx - 26, ny - ns * .9, 5, ns * 1.7);
        big(ctx, 'Daron Acemoglu', nx, ny, ns, span(t, s.a - .2, s.a + .6));
        caps(ctx, 'MIT · NOBEL PRIZE IN ECONOMICS 2024', nx + 2, ny + ns * .62, span(t, s.a + .1, s.a + .8) * (1 - m), { size: 24 });
        caps(ctx, 'NOTHING TO SELL HERE', nx + 2, ny + ns * .62 + 60, span(t, tN - .1, tN + .4) * (1 - m), { size: 24, col: GOLD.lit, spacing: .26 });
        ctx.restore(); }
      K.quoteCard95(ctx, t, s.T, 'K4', { u: qu, size: Q4.size, y: Q4.y, out: span(t, q.end + .15, q.end + .7) });
      // the word "direction" lifts out of the quote and splits into two blueprint arrows that point down at the two sheets (1.05)
      const dU = span(t, q.end + .2, q.end + .6), aU = span(t, q.end + .45, s.b + .2);
      if (dU > 0) { big(ctx, [['direction', .9]], 960, lerp(470, 430, expoOut(dU)), 96, dU, { align: 'center' });
        arrow(ctx, [930, 480], [560, 860], aU, rgba(GOLD.lit, .9), 5); arrow(ctx, [990, 480], [1360, 860], span(t, q.end + .55, s.b + .3), rgba(STEEL.lit, .85), 5);
        caps(ctx, 'TWO BLUEPRINTS', 960, 560, span(t, q.end + .6, q.end + 1), { size: 20, col: INK.sub, align: 'center', spacing: .3 }); }
    } };
  const rise = K.rise;

  // ================================================================ S3 two blueprints
  const L = [160, 210, 760, 600], Rb = [1000, 210, 760, 600], SCR = [Rb[0] + 430, Rb[1] + 200, 220, 150];
  const S3 = { id: '1.05', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, win: (t, s) => zr(SCR, B.breathe(t, s, .05), 1540, 420) },
    draw(ctx, t, s) {
      const tH = s.w('help you'), tG = s.w('let you go'), t6 = s.r('1.06'), tLo = s.w('live off'), tHo = s.w('hours'), tK = s.w('keep you'), z = B.breathe(t, s, .05);
      ctx.save(); zoomAt(ctx, z, 1540, 420);
      K.ground(ctx, t, { glow: [960, 500, 1000, .35], stars: 30 });
      const dimL = .7 * span(t, t6 - .2, t6 + .5), col = rgba(P.cream, .85);
      sheet(ctx, t, ...L, span(t, s.a - .4, s.a + .5), 'BLUEPRINT A', dimL);
      sheet(ctx, t, ...Rb, span(t, s.a - .2, s.a + .7), 'BLUEPRINT B', 0);
      // A: person, screen, then a dashed line leads out through an open door
      ctx.save(); ctx.globalAlpha *= (1 - .6 * dimL) * span(t, s.a, s.a + .6);
      bpPerson(ctx, L[0] + 200, L[1] + 470, 240, col); bpScreen(ctx, L[0] + 330, L[1] + 200, 200, 136, rgba(CYAN.body, .8));
      const dx = L[0] + 600, dy = L[1] + 200, op = sineIO(span(t, tH, tH + .8));
      ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.strokeRect(dx, dy, 100, 270); ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx - 60 * op, dy + 20 * op); ctx.lineTo(dx - 60 * op, dy + 270 + 10 * op); ctx.lineTo(dx, dy + 270); ctx.stroke();
      const lu = span(t, tG - .3, tG + .8); if (lu > 0) { ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(L[0] + 230, L[1] + 380); ctx.lineTo(lerp(L[0] + 230, dx + 140, sineIO(lu)), L[1] + 380); ctx.stroke(); ctx.setLineDash([]); }
      caps(ctx, 'HELPS, THEN LETS YOU GO', L[0] + 40, L[1] + L[3] - 50, span(t, tG - .2, tG + .3), { size: 24, col: GOLD.lit, spacing: .2 });
      ctx.restore();
      // B: person, screen, a thread from the person to a spool that keeps winding
      ctx.save(); ctx.globalAlpha *= span(t, s.a + .2, s.a + .8);
      bpPerson(ctx, Rb[0] + 200, Rb[1] + 470, 240, col); bpScreen(ctx, ...SCR, rgba(CYAN.body, .8));
      const th = span(t, tLo - .3, tLo + .6), wind = Math.max(0, t - tLo);
      if (th > 0) { const p0 = [Rb[0] + 230, Rb[1] + 300], p1 = [SCR[0] + 20, SCR[1] + SCR[3] / 2]; ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo((p0[0] + p1[0]) / 2, p0[1] + 30 - 30 * span(t, tK, tK + .8), lerp(p0[0], p1[0], expoOut(th)), lerp(p0[1], p1[1], expoOut(th))); ctx.stroke(); }
      const sx = SCR[0] + SCR[2] + 40, sy = SCR[1] + SCR[3] + 80, sr = 34 + 6 * span(t, tHo, tHo + 2.5);
      ctx.save(); ctx.globalAlpha *= span(t, tLo, tLo + .5); ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, 7); ctx.stroke();
      ctx.translate(sx, sy); ctx.rotate(wind * 2.6); for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sr * .8, 0); ctx.stroke(); } ctx.restore();
      caps(ctx, 'HOURS', sx, sy + sr + 34, span(t, tHo - .1, tHo + .3), { size: 18, col: STEEL.lit, align: 'center', spacing: .26 });
      caps(ctx, 'LIVES OFF YOUR HOURS', Rb[0] + 40, Rb[1] + Rb[3] - 50, span(t, tHo - .2, tHo + .3), { size: 24, col: STEEL.lit, spacing: .2 });
      ctx.restore();
      ctx.restore();
    } };

  // ================================================================ S4 the chat window, the ad slot
  const CW = [170, 170, 820, 590];
  const S4 = { id: '1.07', out: { k: 'pull', lead: .5, dur: 1.0, win: () => [799, 459, 322, 159] },
    draw(ctx, t, s) {
      const tC = s.w('ChatGPT'), tT = s.w('testing ads'), z = B.breathe(t, s, .03);
      ctx.save(); zoomAt(ctx, z, 600, 470);
      K.ground(ctx, t, { glow: [600, 460, 900, .35], col: P.blue0, stars: 30 });
      B.chatWindow(ctx, t, ...CW, { ad: span(t, tT - .2, tT + .6), msgs: span(t, s.a - .6, s.a + .6) });
      ctx.restore();
      const x = 1090; big(ctx, 'ChatGPT', x, 380, 84, span(t, tC - .2, tC + .4));
      caps(ctx, 'ADS TEST SINCE 9 FEB 2026', x + 2, 450, span(t, tT - .3, tT + .2), { size: 26, col: P.cream, spacing: .18 });
      caps(ctx, 'STARTED IN THE U.S.,', x + 2, 500, span(t, tT, tT + .5), { size: 22, spacing: .18 });
      caps(ctx, 'FREE AND GO TIERS', x + 2, 534, span(t, tT + .1, tT + .6), { size: 22, spacing: .18 });
      K.source(ctx, 'SOURCE: OPENAI, "TESTING ADS IN CHATGPT", 9 FEB 2026', span(t, tT, tT + .6));
    } };

  // ================================================================ S5 the endless feed
  const S5 = { id: '1.08', out: { k: 'fn', lead: .3, dur: .8, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const t9 = s.r('1.09'), tS = s.w('Social media'), d = Math.max(0, t - s.a - .5), scroll = d < .8 ? 160 * d * d / .8 * .5 : 160 * (d - .4) * (1 + .15 * d);
      K.ground(ctx, t, { glow: [960, 450, 900, .4], col: P.blue0, stars: 30 });
      K.phone(ctx, t, { x: 960, y: 450, h: 760, rot: 0, hand: false }, (c, w, h) => B.feed(c, w, h, scroll));
      caps(ctx, 'SOCIAL MEDIA', 520, 470, span(t, tS - .1, tS + .3), { size: 30, col: P.cream, align: 'right', spacing: .26 });
      caps(ctx, 'MADE THAT CHOICE ONCE', 520, 512, span(t, tS + .4, tS + .9), { size: 20, align: 'right' });
      // 1.09 small evening hours drift in from the right and drain into the feed
      const hu = span(t, t9 - .3, t9 + .2);
      if (hu > 0) ['7 PM', '8 PM', '9 PM', '10 PM', '11 PM', 'MIDNIGHT'].forEach((lab, i) => { const p = ((t - t9 + .3) * .45 - i * .17); if (p <= 0 || p >= 1) return; const e = sineIO(p);
        const x = lerp(1640, 1010, e), y = lerp(300 + i * 70, 470, e); ctx.save(); ctx.globalAlpha *= hu * (1 - span(p, .75, 1)); const sc = 1 - .7 * e; ctx.translate(x, y); ctx.scale(sc, sc); caps(ctx, lab, 0, 0, 1, { size: 26, col: GOLD.lit, align: 'center', spacing: .2 }); ctx.restore(); });
      caps(ctx, 'WE STILL LIVE WITH IT', 1400, 760, span(t, t9 + .1, t9 + .6), { size: 20, align: 'center' });
    } };

  // ================================================================ S6 the lever, big: who throws it?
  const S6 = { id: '1.10', out: { k: 'portal', lead: .4, dur: 1.0, ease: sineIO, radius: 10, win: () => { const g = S6.grip || [800, 300]; return [g[0] - 110, g[1] - 62, 220, 124]; } },
    draw(ctx, t, s) {
      const tW = s.w('Who throws'), z = 1.0 + .06 * sineIO(span(t, s.a - .3, s.b + .3));
      ctx.save(); zoomAt(ctx, z, 900, 400);
      K.ground(ctx, t, { glow: [960, 520, 800, .4], stars: 40 });
      ctx.fillStyle = K.lin(ctx, 0, 820, 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-200, 820, W + 400, H); ctx.fillStyle = rgba(GOLD.lit, .2); ctx.fillRect(-200, 820, W + 400, 2);
      const r = K.lever(ctx, 1080, 824, 560, t, { throw: 0, lit: .5 + .5 * span(t, tW - .2, tW + .4), n: 1 });
      ctx.restore(); S6.grip = zp(r.grip, z, 900, 400);
      const qa = 1 - span(t, s.b - .42, s.b - .2);   // fade before the portal grows, so the type never zooms through it
      if (qa > 0) { ctx.save(); ctx.globalAlpha *= qa; K.question(ctx, 'Who throws it?', 600, 300, 96, span(t, tW - .2, tW + .5), { warm: 'throws', w: 900 }); ctx.restore(); }
    } };

  // ================================================================ S7 the settings panel → Australia → the rule
  const PN = [560, 160, 800, 560], AU = [450, 220, 700, 560];
  const rows = ['MEMORY', 'ADS IN CONVERSATIONS', 'KEEP ME ENGAGED', 'WORK FOR MY GOAL'];
  const S7 = { id: '1.11', out: { k: 'fn', lead: .35, dur: .9, fn: B.tiltFn(1) },
    draw(ctx, t, s) {
      const tT = s.w('tonight'), t12 = s.r('1.12'), tAu = s.w('Australia'), tAge = s.w('age limit'), t13 = s.r('1.13'), tNo = s.w('no ads'), tOp = s.w('open up');
      const z = 1.0 + .04 * sineIO(span(t, s.a - .3, s.b + .3));
      ctx.save(); zoomAt(ctx, z, 960, 480);
      K.ground(ctx, t, { glow: [900, 460, 900, .4], col: P.blue0, stars: 30 });
      // the panel (1.11); its content goes, its frame becomes the coast (1.12)
      const pc = 1 - span(t, t12 - .5, t12 - .1), mo = span(t, t12 - .2, t12 + 1.0);
      if (mo <= 0) { ctx.save(); ctx.globalAlpha *= span(t, s.a - .4, s.a + .3); ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(PN[0] + 12, PN[1] + 18, PN[2], PN[3], 20); ctx.fill();
        ctx.fillStyle = K.lin(ctx, 0, PN[1], 0, PN[1] + PN[3], [[0, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(...PN, 20); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
      else B.australia(ctx, ...AU, t, { morph: mo, from: PN, a: 1 - .65 * span(t, t13 - .3, t13 + .5) });
      if (pc > 0) { ctx.save(); ctx.globalAlpha *= pc * span(t, s.a - .2, s.a + .5);
        caps(ctx, 'ASSISTANT SETTINGS', PN[0] + 50, PN[1] + 74, 1, { size: 24, col: P.cream, spacing: .26 }); ctx.fillStyle = rgba(INK.sub, .3); ctx.fillRect(PN[0] + 50, PN[1] + 104, PN[2] - 100, 2);
        rows.forEach((lab, i) => { const y = PN[1] + 170 + i * 96, last = i === 3; caps(ctx, lab, PN[0] + 50, y + 10, 1, { size: 22, col: last ? GOLD.lit : INK.sub, spacing: .16 });
          B.toggle(ctx, PN[0] + PN[2] - 150, y - 26, 96, last ? span(t, tT - .05, tT + .25) : i === 0 ? 1 : 0); });
        const tip = [PN[0] + PN[2] - 80, PN[1] + 170 + 3 * 96 + 6], reach = expoOut(span(t, s.a, tT - .05)), back = sineIO(span(t, tT + .5, t12 - .4));
        B.yourHand(ctx, lerp(tip[0] + 260, tip[0], reach) + 300 * back, lerp(tip[1] + 300, tip[1], reach) + 300 * back, { s: 1.1 });
        caps(ctx, 'TONIGHT', tip[0] + 150, tip[1] + 10, span(t, tT - .1, tT + .3), { size: 26, col: GOLD.lit, align: 'center', spacing: .3 });
        ctx.restore(); }
      ctx.restore();
      // 1.12 the tag: MINIMUM AGE 16 FOR SOCIAL MEDIA · SINCE 10 DEC 2025 → 1.13 it grows into the rule card
      const au = span(t, tAu - .3, tAu + .3), rc = sineIO(span(t, t13 - .3, t13 + .6));
      caps(ctx, 'AUSTRALIA', AU[0] + AU[2] * .46, AU[1] + AU[3] * .52, span(t, tAu - .2, tAu + .3) * (1 - rc), { size: 30, col: P.cream, align: 'center', spacing: .3 });
      if (au > 0) {
        const x = lerp(1230, 140, rc), y = lerp(430, 180, rc), w = lerp(520, 1640, rc), h = lerp(200, 600, rc);
        ctx.save(); ctx.globalAlpha *= clamp(au * 2); ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 10, y + 16, w, h, 14); ctx.fill();
        ctx.fillStyle = K.lin(ctx, 0, y, 0, y + h, [[0, mixHex(NIGHT.c, GOLD.shade, .12)], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2; ctx.stroke();
        const ta = 1 - span(rc, 0, .35);
        if (ta > 0) { ctx.globalAlpha *= ta; big(ctx, [['Minimum age ', 0], ['16', .9]], x + 40, y + 92, 60, au); caps(ctx, 'FOR SOCIAL MEDIA', x + 42, y + 140, span(t, tAu, tAu + .5), { size: 22, col: P.cream });
          caps(ctx, 'SINCE 10 DEC 2025', x + 42, y + 174, span(t, tAge - .2, tAge + .3), { size: 20, col: GOLD.lit }); }
        ctx.restore();
      }
      if (rc > .5) { const ru = span(t, t13 + .1, t13 + .7);
        caps(ctx, 'THE RULE', 220, 270, ru, { size: 22, col: GOLD.lit, spacing: .3 });
        sayLine(ctx, t, [['No', tNo, .95], ['ads', tNo + .25, .95], ['in', s.w('in a conversation')], ['a', s.w('in a conversation') + .1], ['conversation', s.w('conversation')]], 220, 400, 70);
        sayLine(ctx, t, [['where', s.w('where people')], ['people', s.w('people open')], ['open', tOp - .2], ['up.', tOp]], 220, 490, 70);
        ctx.save(); zoomAt(ctx, .6, 1640, 290); B.chatWindow(ctx, t, 1000, 230, 820, 590, { ad: span(t, t13 + .2, t13 + .9), cross: span(t, tNo, tNo + .5), msgs: ru }); ctx.restore(); }
      K.source(ctx, 'AUSTRALIA: ESAFETY COMMISSIONER · LAW IN FORCE SINCE 10 DEC 2025', span(t, tAu, tAu + .5) * (1 - span(t, t13 - .4, t13)));
    } };

  // ================================================================ S8 the goal dial in your hand; not the company, not the state
  const DC = [700, 480, 170];
  const S8 = { id: '1.14', out: { k: 'iris', lead: .4, dur: 1.0, c: (t, s) => [DC[0], DC[1], DC[2] * .4] },
    draw(ctx, t, s) {
      const tS = s.w('sets the goal'), t15 = s.r('1.15'), t16 = s.r('1.16');
      K.ground(ctx, t, { glow: [800, 480, 900, .4], stars: 30 });
      const u = span(t, s.a - .4, s.a + .5), turn = sineIO(span(t, tS - .1, tS + .7));
      // the dial: a ring with a gold arc (the goal) and a knob turned by your hand
      ctx.save(); ctx.globalAlpha *= clamp(u * 2); const [x, y, r] = DC;
      ctx.fillStyle = rgba(NIGHT.a, .9); ctx.beginPath(); ctx.arc(x, y, r * 1.1, 0, 7); ctx.fill();
      ctx.strokeStyle = rgba(STEEL.base, .4); ctx.lineWidth = r * .1; ctx.beginPath(); ctx.arc(x, y, r * .9, 0, 7); ctx.stroke();
      const g0 = -Math.PI * .75, g1 = lerp(g0 + .3, g0 + Math.PI * 1.1, turn);
      ctx.strokeStyle = GOLD.lit; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r * .9, g0, g1); ctx.stroke();
      ctx.fillStyle = mixHex(NIGHT.d, GOLD.shade, .4); ctx.beginPath(); ctx.arc(x, y, r * .55, 0, 7); ctx.fill();
      ctx.strokeStyle = GOLD.core; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(g1) * r * .5, y + Math.sin(g1) * r * .5); ctx.stroke();
      K.halo(ctx, x + Math.cos(g1) * r * .9, y + Math.sin(g1) * r * .9, 50, .6, rgba(GOLD.lit, 1), GOLD.core);
      ctx.restore();
      B.yourHand(ctx, x + r * .45 + 20 * turn, y + r * .5 - 10 * turn, { s: 1.2, rot: -.7 + .3 * turn, a: span(t, s.a - .3, s.a + .4) });
      caps(ctx, 'THE USER SETS THE GOAL', x, 230, span(t, tS - .2, tS + .3), { size: 28, col: GOLD.lit, align: 'center', spacing: .26 });
      // the company block and the state building beside it dim, one after another
      const cU = span(t, t15 - .5, t15), sU = span(t, t16 - .5, t16);
      ctx.save(); ctx.globalAlpha *= clamp(cU * 2); B.companyBlock(ctx, 1240, 640, 170, span(t, t15 + .1, t15 + .6)); ctx.restore();
      caps(ctx, 'NOT THE COMPANY', 1290, 710, span(t, t15 - .05, t15 + .3), { size: 22, col: P.cream, align: 'center', spacing: .2 });
      ctx.save(); ctx.globalAlpha *= clamp(sU * 2); B.stateBuilding(ctx, 1620, 640, 170, span(t, t16 + .1, t16 + .6)); ctx.restore();
      caps(ctx, 'NOT THE STATE', 1620, 710, span(t, t16 - .05, t16 + .3), { size: 22, col: P.cream, align: 'center', spacing: .2 });
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8];
}
