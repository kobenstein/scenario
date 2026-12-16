// Film 101 · the LEAD's shared helpers (c01-c10 are all built by the LEAD: no builder sub-agents in this run). Pure functions of t.
// kf (keyframed camera), caption (serif line), fadeOut, bez, scr (= viewPt), icon (flat cut-outs: briefcase, bell, phone, calendar, bill,
// scroll, codex, palm, fold, bust, page, line, slip), openBook, answerBubble (the machine's cyan answer bubble, never real answer text).
import * as K from './f101_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, drift, prng, halo, dust, caps, big, T, maskLine, view, viewPt,
  GOLD, CYAN, STEEL, INK, PAPER, QG, MORN, bubble } = K;
// ----------------------------------------------------------------------------------------------- small helpers
export const bez = (p0, p1, p2, u) => [(1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * p1[0] + u * u * p2[0], (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * p1[1] + u * u * p2[1]];
// keyframed camera: keys [[t, {x, y, z, fx, fy}], …], eased between keys (sineIO); values carry over
export function kf(t, keys) {
  const full = []; let prev = { x: 0, y: 0, z: 1, fx: W / 2, fy: H / 2 };
  for (const [tk, v] of keys) { prev = { ...prev, ...v }; full.push([tk, prev]); }
  if (t <= full[0][0]) return { ...full[0][1] };
  for (let i = 0; i < full.length - 1; i++) { const [t0, a] = full[i], [t1, b] = full[i + 1]; if (t < t1) { const e = sineIO((t - t0) / (t1 - t0)); const o = {}; for (const k in b) o[k] = lerp(a[k], b[k], e); return o; } }
  return { ...full[full.length - 1][1] };
}
export const scr = (cam, d, x, y) => viewPt(cam, d, x, y);
// the film's caption line in the Sunday-table shots: serif, centred, low on the dark under-table area (above the subtitle band)
export function caption(ctx, s, x, y, u, o = {}) { if (u <= 0) return; big(ctx, o.segs || [[s, o.warm ?? 0]], x, y, o.size ?? 50, u, { align: 'center', ...o }); }
export const fadeOut = (t, t0, d = .35) => 1 - span(t, t0, t0 + d);

// flat cut-out icons (the urgent things of a life; the scriptures, philosophers and prayers that stream into the machine)
export const CREAM = '#fbf5e4', PAPERB = '#efe6cf', INKB = '#1b2a66', STEELC = '#8fa9cf', STEELD = '#4a5f96';
export function icon(ctx, kind, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || s <= .5) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const shadow = () => { ctx.fillStyle = rgba(P.night0, .35); ctx.beginPath(); ctx.roundRect(-.5 + .04, -.4 + .06, 1, .8, .08); ctx.fill(); };
  switch (kind) {
    case 'briefcase': shadow(); ctx.fillStyle = STEELD; ctx.beginPath(); ctx.roundRect(-.55, -.3, 1.1, .72, .08); ctx.fill(); ctx.fillStyle = STEELC; ctx.fillRect(-.55, -.3, 1.1, .1);
      ctx.strokeStyle = STEELC; ctx.lineWidth = .07; ctx.beginPath(); ctx.moveTo(-.18, -.3); ctx.lineTo(-.18, -.45); ctx.lineTo(.18, -.45); ctx.lineTo(.18, -.3); ctx.stroke(); ctx.fillStyle = rgba(CREAM, .7); ctx.fillRect(-.06, -.04, .12, .1); break;
    case 'bell': ctx.fillStyle = STEELC; ctx.beginPath(); ctx.moveTo(-.42, .24); ctx.quadraticCurveTo(-.42, -.46, 0, -.5); ctx.quadraticCurveTo(.42, -.46, .42, .24); ctx.lineTo(.54, .32); ctx.lineTo(-.54, .32); ctx.closePath(); ctx.fill();
      ctx.fillStyle = STEELD; ctx.beginPath(); ctx.arc(0, .42, .09, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(CREAM, .8); ctx.lineWidth = .05; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(0, -.05, .66, sd < 0 ? Math.PI * 1.08 : -Math.PI * .28, sd < 0 ? Math.PI * 1.28 : -Math.PI * .08); ctx.stroke(); } break;
    case 'phone': ctx.fillStyle = '#121a44'; ctx.beginPath(); ctx.roundRect(-.28, -.5, .56, 1, .08); ctx.fill(); ctx.fillStyle = rgba('#cfe6ff', .85); ctx.beginPath(); ctx.roundRect(-.22, -.42, .44, .8, .04); ctx.fill();
      ctx.fillStyle = rgba(STEELD, .7); for (let i = 0; i < 4; i++) ctx.fillRect(-.16, -.32 + i * .16, i % 2 ? .22 : .3, .06); break;
    case 'calendar': shadow(); ctx.fillStyle = PAPERB; ctx.fillRect(-.42, -.42, .84, .86); ctx.fillStyle = STEELD; ctx.fillRect(-.42, -.42, .84, .2); ctx.fillStyle = rgba(INKB, .5);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) ctx.fillRect(-.32 + i * .18, -.1 + j * .16, .1, .08); ctx.fillStyle = STEELC; for (const xx of [-.22, .22]) ctx.fillRect(xx - .03, -.5, .06, .16); break;
    case 'bill': ctx.fillStyle = PAPERB; ctx.beginPath(); ctx.moveTo(-.32, -.5); ctx.lineTo(.32, -.5); ctx.lineTo(.32, .42); for (let i = 0; i < 6; i++) ctx.lineTo(.32 - (i + .5) * .107, i % 2 ? .42 : .5); ctx.lineTo(-.32, .42); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba(INKB, .55); for (let i = 0; i < 5; i++) { ctx.fillRect(-.24, -.38 + i * .14, .3, .05); ctx.fillRect(.12, -.38 + i * .14, .1, .05); } break;
    case 'scroll': ctx.fillStyle = PAPERB; ctx.fillRect(-.5, -.26, 1, .52); ctx.fillStyle = rgba(INKB, .45); for (let i = 0; i < 4; i++) ctx.fillRect(-.38, -.16 + i * .1, .76 - (i % 2) * .2, .04);
      ctx.fillStyle = '#c9a45a'; for (const xx of [-.52, .52]) { ctx.beginPath(); ctx.ellipse(xx, 0, .09, .32, 0, 0, 7); ctx.fill(); } ctx.fillStyle = '#8a6a3a'; for (const xx of [-.52, .52]) { ctx.beginPath(); ctx.ellipse(xx, 0, .04, .32, 0, 0, 7); ctx.fill(); } break;
    case 'codex': shadow(); ctx.fillStyle = '#4d3b78'; ctx.beginPath(); ctx.roundRect(-.36, -.48, .72, .96, .05); ctx.fill(); ctx.fillStyle = '#c9a45a'; ctx.fillRect(-.36, -.48, .1, .96);
      ctx.strokeStyle = rgba('#f2c35a', .8); ctx.lineWidth = .035; ctx.strokeRect(-.18, -.32, .44, .64); ctx.fillStyle = rgba(CREAM, .85); ctx.fillRect(.33, -.44, .04, .88); break;
    case 'palm': for (let i = 0; i < 4; i++) { ctx.fillStyle = mixHex('#d8b878', '#a8844a', i / 4); ctx.beginPath(); ctx.roundRect(-.62 + i * .02, -.2 + i * .1, 1.24, .09, .045); ctx.fill(); ctx.fillStyle = rgba('#5a4026', .45); for (let j = 0; j < 6; j++) ctx.fillRect(-.48 + j * .17, -.18 + i * .1, .1, .02); }
      ctx.strokeStyle = '#7a5a34'; ctx.lineWidth = .035; ctx.beginPath(); ctx.moveTo(-.3, -.34); ctx.lineTo(-.3, .28); ctx.moveTo(.3, -.34); ctx.lineTo(.3, .28); ctx.stroke(); break;
    case 'fold': ctx.fillStyle = PAPERB; ctx.beginPath(); for (let i = 0; i <= 5; i++) { const xx = -.55 + i * .22, yy = i % 2 ? -.34 : -.42; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } for (let i = 5; i >= 0; i--) ctx.lineTo(-.55 + i * .22, i % 2 ? .42 : .34); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba(INKB, .3); ctx.lineWidth = .025; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-.55 + i * .22, i % 2 ? -.34 : -.42); ctx.lineTo(-.55 + i * .22, i % 2 ? .42 : .34); ctx.stroke(); } ctx.fillStyle = rgba(INKB, .45); for (let i = 0; i < 5; i++) ctx.fillRect(-.5 + i * .22, -.12, .12, .04); break;
    case 'bust': ctx.fillStyle = '#5a6aa8'; ctx.fillRect(-.3, .3, .6, .16); ctx.beginPath(); ctx.moveTo(-.38, .3); ctx.quadraticCurveTo(-.36, -.02, 0, -.04); ctx.quadraticCurveTo(.36, -.02, .38, .3); ctx.closePath(); ctx.fill();
      ctx.fillRect(-.08, -.16, .16, .16); ctx.beginPath(); ctx.ellipse(0, -.3, .17, .2, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba(CREAM, .35); ctx.beginPath(); ctx.ellipse(.07, -.34, .06, .12, .3, 0, 7); ctx.fill(); break;
    case 'page': shadow(); ctx.fillStyle = PAPERB; ctx.fillRect(-.36, -.48, .72, .96); ctx.fillStyle = rgba(INKB, .42); for (let i = 0; i < 7; i++) ctx.fillRect(-.26, -.36 + i * .11, i === 6 ? .3 : .52, .04); break;
    case 'line': ctx.strokeStyle = rgba(CREAM, .9); ctx.lineWidth = .08; ctx.beginPath(); for (let i = 0; i <= 10; i++) { const xx = -.5 + i * .1, yy = Math.sin(i * 1.7 + (o.seed || 0)) * .12; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.stroke(); break;
    case 'slip': ctx.fillStyle = PAPERB; ctx.beginPath(); ctx.moveTo(-.4, -.25); ctx.lineTo(.4, -.25); ctx.lineTo(.4, .25); ctx.lineTo(-.4, .25); ctx.closePath(); ctx.fill(); ctx.fillStyle = mixHex(PAPERB, '#a89a7a', .5); ctx.beginPath(); ctx.moveTo(-.4, -.25); ctx.lineTo(0, .02); ctx.lineTo(.4, -.25); ctx.closePath(); ctx.fill(); break;
  }
  ctx.restore();
}
// an open book (the library fan): two pages, a gold edge; o { a, w, h, blank (a dashed empty frame instead) }
export function openBook(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  if (o.blank) { ctx.strokeStyle = rgba(CREAM, .85); ctx.lineWidth = 3; ctx.setLineDash([10, 9]); ctx.lineDashOffset = -t * 12; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 8); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); return; }
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 5, -h / 2 + 8, w, h, 5); ctx.fill();
  ctx.fillStyle = '#c9a45a'; ctx.beginPath(); ctx.moveTo(-w / 2 - 4, -h / 2 + 6); ctx.quadraticCurveTo(0, -h / 2 + 16, w / 2 + 4, -h / 2 + 6); ctx.lineTo(w / 2 + 4, h / 2 + 4); ctx.quadraticCurveTo(0, h / 2 + 14, -w / 2 - 4, h / 2 + 4); ctx.closePath(); ctx.fill();
  for (const sd of [-1, 1]) { ctx.fillStyle = sd < 0 ? PAPERB : CREAM; ctx.beginPath(); ctx.moveTo(0, -h / 2 + 8); ctx.quadraticCurveTo(sd * w * .25, -h / 2 - 4, sd * w / 2, -h / 2); ctx.lineTo(sd * w / 2, h / 2 - 4); ctx.quadraticCurveTo(sd * w * .25, h / 2 - 8, 0, h / 2 + 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(INKB, .35); for (let i = 0; i < 4; i++) ctx.fillRect(sd < 0 ? -w * .42 : w * .08, -h * .28 + i * h * .16, w * .34, 2.5); }
  ctx.fillStyle = rgba('#8a6a3a', .7); ctx.fillRect(-1, -h / 2 + 8, 2, h - 4);
  ctx.restore();
}
// the machine's answer: the cyan bubble with text bars (we never write an answer for it); o { u, r, soft 0..1 (warm edge), stop 0..1 (the full stop lands), a }
export function answerBubble(ctx, x, y, r, t, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return null; const soft = clamp(o.soft ?? 0), firm = o.firm ?? 0;
  const rr = r * (1 + .06 * Math.sin(Math.PI * clamp(firm * 1.2)));
  if (soft > 0) halo(ctx, x, y, rr * 2.4, .28 * soft, '#ffcf7a', '#fff1c8');
  const b = bubble(ctx, x, y, rr, t, { u, col: 'cyan', text: '', tail: o.tail ?? 2.55, glow: .7 + .4 * soft, streak: false, seed: 4, a: o.a ?? 1 });
  if (!b) return null;
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 2 - .6);
  const bx = b.x, by = b.y, lw = [1.25, 1.05, .72];
  ctx.fillStyle = rgba('#0b5c78', .55); lw.forEach((k, i) => { ctx.beginPath(); ctx.roundRect(bx - rr * .64, by - rr * .36 + i * rr * .3, rr * k, rr * .11, rr * .05); ctx.fill(); });
  if (soft > 0) { ctx.strokeStyle = rgba('#ffd98a', .75 * soft); ctx.lineWidth = Math.max(2, rr * .045); ctx.beginPath(); ctx.ellipse(bx, by, b.rx * 1.04, b.ry * 1.04, 0, 0, 7); ctx.stroke(); }
  const st = clamp(o.stop ?? 0); if (st > 0) { const e = expoIn(clamp(st * 1.4)), dy = (1 - e) * -rr * 1.6, sq = st > .7 ? 1 + .25 * Math.sin(Math.PI * span(st, .7, 1)) : 1;
    ctx.fillStyle = '#0b4a62'; ctx.beginPath(); ctx.ellipse(bx - rr * .64 + rr * .72 + rr * .16, by - rr * .36 + 2 * rr * .3 + rr * .055 + dy, rr * .085 * sq, rr * .085 / sq, 0, 0, 7); ctx.fill(); }
  ctx.restore(); return b;
}

