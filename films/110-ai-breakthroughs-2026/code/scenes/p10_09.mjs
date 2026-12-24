// Film 110 · PLACES 10–9 (12:24–14:05) · builder B. One shot per new image (id = its first row); carriers (MOTION.md §6):
// HARD CUT at mid-roll 4: Z.16's NORMAL stamp sits on the same spot, now on a light box of the reading room; it lifts off, the camera
// pulls back along the long row of light boxes with one doctor (10) · portal through that box into the next one: Sweden, every picture
// needs two readers, the second place stays empty · pull out of a picture card over three women; the cards fly on to the reading room in
// Malmö: Kristina Lång, the machine takes the empty second seat, her hand on the report opens the clip window (or slides to the quote
// card) · the quote card (C3e, original wording) · slide on to the report: 74 of 100, 80, six gold women, found · iris from one gold ring
// into the gold point in your chest → down to the atom (9): the core, the bands, it flies apart and snaps back · pull out of the chalk
// sketch of the core: the blackboard, the broken equals sign, the disc writes the proof · portal through the proof into the institute:
// five physicists, NOVEMBER, the check, parts stay dark, the machine beside it · the proof lines fill the frame at y 380–700 and wipe on
// into builder C's isobars (08.01).
import { Path2D } from '@napi-rs/canvas';
import * as K from '../lib/f110_kit.mjs';
import { toClip } from './common.mjs';
import { glowPath, gnum, shade, pnAt, capAt, personW, disc } from './p18_14.mjs';
import { STAMP_Z16 } from './az.mjs';
const { W, H, P, GOLD, AMBER, CYAN, NIGHT, PAPER, INK, STEEL, clamp, lerp, span, sineIO, quartIO, expoOut, back, rise, on, live, at, shot, FN, caps, T, big, wrap,
  rgba, mixHex, lin, rad, halo, hash01, prng, PULL, PORT, IRIS, SLIDE, CUT, mrPre, sky, stampWord, measure } = K;
const H01 = hash01;

// ======================================================================= private helpers
const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };
const DAWN = .15;   // places 10 and 9: the night begins to turn (MOTION.md §5.4)
// the reading room: a warm indigo wall, a floor, an amber lamp glow (o.lamp [x, y, r, a]); dawn tints the wall a little warmer
function room(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, -300, 0, 900, [[0, mixHex('#0b1036', '#2a2450', DAWN)], [1, mixHex('#1a1d50', '#3a2c55', DAWN)]]); ctx.fillRect(-W * 2, -H, W * 5, H * 3);
  const fy = o.floor ?? 830; ctx.fillStyle = lin(ctx, 0, fy, 0, fy + 300, [[0, '#15123a'], [1, '#0a0822']]); ctx.fillRect(-W * 2, fy, W * 5, H); ctx.fillStyle = rgba(GOLD.lit, .12); ctx.fillRect(-W * 2, fy, W * 5, 2);
  if (o.lamp) halo(ctx, o.lamp[0], o.lamp[1], o.lamp[2] ?? 700, o.lamp[3] ?? .3, AMBER.base, AMBER.lit);
}
// a mammogram (side view): the soft breast shape from the left edge, pectoral wedge, fibrous strands; o.flip mirrors, o.mark gold ring
function mammo(ctx, x, y, w, h, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = '#05081a'; ctx.fillRect(x, y, w, h);
  if (o.flip) { ctx.translate(x + w, 0); ctx.scale(-1, 1); ctx.translate(-x, 0); }
  const sh = new Path2D(); sh.moveTo(x, y + h * .06); sh.bezierCurveTo(x + w * .45, y + h * .1, x + w * .74, y + h * .34, x + w * .76, y + h * .58); sh.bezierCurveTo(x + w * .74, y + h * .8, x + w * .4, y + h * .94, x, y + h * .97); sh.closePath();
  ctx.fillStyle = rad(ctx, x + w * .05, y + h * .5, w * .8, [[0, rgba('#e8eefc', .85)], [.55, rgba('#a9b6d6', .6)], [1, rgba('#5d6b93', .35)]]); ctx.fill(sh);
  ctx.fillStyle = rgba('#f2f5ff', .35); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * .3, y); ctx.lineTo(x, y + h * .55); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip(sh); ctx.strokeStyle = rgba('#ffffff', .22); ctx.lineWidth = Math.max(1, w * .008);
  for (let i = 0; i < 9; i++) { const yy = y + h * (.2 + i * .075); ctx.beginPath(); ctx.moveTo(x, yy); ctx.bezierCurveTo(x + w * .25, yy + (H01(i + 5) - .5) * h * .1, x + w * .5, y + h * .5 + (yy - y - h * .5) * .5, x + w * .72, y + h * .57); ctx.stroke(); }
  ctx.restore();
  if (o.scan != null && o.scan > 0 && o.scan < 1) { const sx = x + w * o.scan; ctx.fillStyle = rgba(CYAN.body, .35); ctx.fillRect(sx - 2, y, 4, h); halo(ctx, sx, y + h / 2, h * .5, .25, CYAN.deep, CYAN.body); }
  ctx.restore();
  const m = clamp(o.mark ?? 0); if (m > 0) { const mx = o.flip ? x + w * .55 : x + w * .45, my = y + h * .5; halo(ctx, mx, my, w * .16, .7 * m, GOLD.base, GOLD.core); ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .95 * a); ctx.lineWidth = Math.max(2, w * .012); ctx.beginPath(); ctx.arc(mx, my, w * .07, -Math.PI / 2, -Math.PI / 2 + 7 * sineIO(m)); ctx.stroke(); ctx.restore(); }
}
// a light box on the wall: frame, the glow when on, a mammogram on it
function lbox(ctx, x, y, w, h, t, o = {}) {
  const on1 = clamp(o.on ?? 1); if (on1 > 0) halo(ctx, x + w / 2, y + h / 2, Math.max(w, h) * .95, .26 * on1, '#9db8ff', '#eef4ff');
  ctx.fillStyle = '#141b45'; rr(ctx, x - 12, y - 12, w + 24, h + 24, 6); ctx.fill(); ctx.fillStyle = mixHex('#141a40', '#dfe8ff', .8 * on1); ctx.fillRect(x, y, w, h);
  if (on1 > 0) { const g = w * .03; mammo(ctx, x + g, y + g, w / 2 - g * 1.5, h - g * 2, t, { a: on1, scan: o.scan, mark: o.mark }); mammo(ctx, x + w / 2 + g * .5, y + g, w / 2 - g * 1.5, h - g * 2, t, { a: on1, flip: true, scan: o.scan2 }); }
}
// a reading chair (side view, empty), o.a, o.dash = an empty place drawn as a dashed outline
function chair(ctx, x, y, s, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (o.dash) { ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 3; ctx.setLineDash([10, 9]); } else { ctx.strokeStyle = '#2c2a5e'; ctx.lineWidth = 9 * s; }
  ctx.beginPath(); ctx.moveTo(x - 40 * s, y); ctx.lineTo(x - 34 * s, y - 70 * s); ctx.lineTo(x + 36 * s, y - 70 * s); ctx.lineTo(x + 40 * s, y); ctx.moveTo(x - 34 * s, y - 70 * s); ctx.lineTo(x - 42 * s, y - 160 * s); ctx.stroke();
  ctx.setLineDash([]); ctx.restore();
}
// an empty place for a person: a dashed figure outline (the missing second reader)
function ghostFig(ctx, x, y, h, a) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 3; ctx.setLineDash([9, 8]); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y - h * .87, h * .075, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - h * .13, y - h * .03); ctx.lineTo(x - h * .15, y - h * .55); ctx.quadraticCurveTo(x - h * .14, y - h * .74, x, y - h * .76); ctx.quadraticCurveTo(x + h * .14, y - h * .74, x + h * .15, y - h * .55); ctx.lineTo(x + h * .13, y - h * .03); ctx.stroke();
  ctx.setLineDash([]); ctx.restore();
}
const woman = (ctx, x, y, h, o = {}) => personW(ctx, x, y, h, { long: true, ...o });
// a small gold woman (pictogram): head, dress; k grows it in, g = glow
function goldWoman(ctx, x, y, h, k, g = 1) {
  if (k <= 0) return; const s = h * expoOut(clamp(k)); halo(ctx, x, y - s * .5, s * 1.2, .45 * g * clamp(k * 2), GOLD.base, GOLD.core);
  ctx.save(); ctx.fillStyle = lin(ctx, x - s * .3, 0, x + s * .3, 0, [[0, GOLD.base], [.5, GOLD.lit], [1, mixHex(GOLD.base, '#000', .2)]]);
  ctx.beginPath(); ctx.arc(x, y - s * .84, s * .13, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#6a4508', .75); ctx.lineWidth = Math.max(1, s * .035); ctx.beginPath(); ctx.arc(x, y - s * .84, s * .13, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - s * .1, y - s * .68); ctx.quadraticCurveTo(x, y - s * .72, x + s * .1, y - s * .68); ctx.lineTo(x + s * .3, y - s * .1); ctx.lineTo(x - s * .3, y - s * .1); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillRect(x - s * .11, y - s * .1, s * .07, s * .1); ctx.fillRect(x + s * .04, y - s * .1, s * .07, s * .1); ctx.restore();
}
// Sweden (lon, lat, a rough outline) projected around its middle; s = px per degree latitude
const SWE = [[12.9, 55.4], [14.2, 55.4], [14.4, 56], [16, 56.2], [16.5, 57], [16.7, 57.9], [16.9, 58.6], [18.2, 59.3], [18.9, 59.9], [17.4, 60.6], [17.3, 61.3], [17.6, 62.3], [19, 63.5], [20.7, 63.9],
  [21.6, 64.5], [22.2, 65.5], [23.9, 65.8], [23.7, 66.5], [24, 67.2], [23.4, 67.9], [22.4, 68.4], [20.9, 69], [20.2, 68.4], [18.9, 68.5], [18.1, 68], [16.7, 67.5], [16.1, 66.9], [15, 66.1], [14.5, 65.2], [14, 64.4],
  [12.3, 63.8], [12.1, 62.8], [12.6, 61.6], [12.3, 61], [12.9, 60.5], [12.5, 59.9], [11.8, 59.6], [11.4, 59], [11.2, 58.6], [11.9, 57.7], [12.2, 57.3], [12.6, 56.5], [12.9, 55.9], [12.9, 55.4]];
const swe = (cx, cy, s) => SWE.map(([lo, la]) => [cx + (lo - 17.5) * .47 * s, cy - (la - 62.2) * s]);
// the 100 dots of the result page (10 × 10): world centre, pitch
const G10 = { x: 1150, y: 520, p: 34 };
const dotP = (i) => [G10.x + ((i % 10) - 4.5) * G10.p, G10.y + (Math.floor(i / 10) - 4.5) * G10.p];
// chalk on the blackboard: serif letters + Inter for μ ν (the serif has no Greek), slight wobble, written in with k
function chalk(ctx, toks, x, y, size, k, o = {}) {
  if (k <= 0) return; ctx.save(); let xx = x; const tot = toks.length;
  toks.forEach(([s, kind], i) => { const kk = clamp(k * tot - i); const sz = kind ? size * .5 : size, dy = kind === 's' ? size * .18 : kind === 'u' ? -size * .42 : 0;
    ctx.font = kind ? `400 ${sz}px Inter` : `${sz}px "Instrument Serif"`; const w = ctx.measureText(s).width;
    if (kk > 0) { ctx.fillStyle = rgba(o.col || '#e9ecf7', .88 * kk); ctx.fillText(s, xx + (H01(i + 3) - .5) * 2, y + dy + (H01(i + 9) - .5) * 2); }
    xx += w + (kind ? size * .02 : size * .06); });
  ctx.restore(); return xx;
}
// the gold atomic core: n balls packed in a disc; positions (seeded), each with its own colour (protons gold, neutrons pale)
const CORE = (() => { const r = prng(909), pts = []; const n = 14; for (let i = 0; i < n; i++) { const q = i * 2.39996, d = Math.sqrt((i + .5) / n); pts.push([Math.cos(q) * d, Math.sin(q) * d * .92, i % 2, r()]); } return pts; })();
function coreBalls(ctx, cx, cy, R, t, o = {}) {   // o.apart 0..1 (fly apart), o.bands 0..1, o.flash 0..1
  const ap = o.apart ?? 0, bd = clamp(o.bands ?? 0), br = R * .3;
  const P2 = CORE.map(([x, y, kind, r], i) => { const d = Math.hypot(x, y) || .3, ux = x / d, uy = y / d, wob = 1.5 * Math.sin(t * 2 + i);
    return [cx + x * R * .82 + ux * ap * R * (1.4 + r * 1.2) + wob, cy + y * R * .82 + uy * ap * R * (1.4 + r * 1.2) + wob * .6, kind]; });
  for (const [x, y, kind] of P2) { const col = kind ? GOLD.lit : mixHex(GOLD.lit, P.cream, .55); halo(ctx, x, y, br * 1.8, .25, GOLD.base, GOLD.core);
    ctx.fillStyle = rad(ctx, x - br * .35, y - br * .4, br * 1.2, [[0, '#fffaf0'], [.35, col], [1, mixHex(col, '#3a2a10', .55)]]); ctx.beginPath(); ctx.arc(x, y, br, 0, 7); ctx.fill(); }
  if (bd > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    for (let i = 0; i < P2.length; i++) for (let j = i + 1; j < P2.length; j++) { const [x1, y1] = P2[i], [x2, y2] = P2[j], d = Math.hypot(x2 - x1, y2 - y1); if (d > R * .62) continue;
      const fl = .75 + .25 * Math.sin(t * 9 + i * 3 + j), mx = (x1 + x2) / 2 + Math.sin(t * 3 + i + j) * R * .05, my = (y1 + y2) / 2 + Math.cos(t * 2.6 + i - j) * R * .05;
      ctx.strokeStyle = rgba('#ffe7b0', .5 * bd * fl); ctx.lineWidth = R * .05; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(mx, my, x2, y2); ctx.stroke();
      ctx.strokeStyle = rgba('#fffaf0', .7 * bd * fl); ctx.lineWidth = R * .015; ctx.stroke(); }
    ctx.restore(); }
  const fl = clamp(o.flash ?? 0); if (fl > 0) halo(ctx, cx, cy, R * 3, .8 * fl, GOLD.base, '#fffaf0');
}
// pale electron shells around the core
function shells(ctx, cx, cy, R, t, a) {
  if (a <= 0) return; ctx.save(); for (let i = 0; i < 3; i++) { const ang = i * 1.05 + .3, rx = R * (2.6 + i * .9), ry = R * (.9 + i * .25);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.strokeStyle = rgba(P.cream, .22 * a); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 7); ctx.stroke();
    const q = t * (.6 - i * .12) + i * 2; ctx.fillStyle = rgba('#dfe8ff', .85 * a); ctx.beginPath(); ctx.arc(Math.cos(q) * rx, Math.sin(q) * ry, 6, 0, 7); ctx.fill(); halo(ctx, Math.cos(q) * rx, Math.sin(q) * ry, 22, .3 * a, '#9db8ff', '#eef4ff'); ctx.restore(); }
  ctx.restore();
}
// the proof panel (09.08–09.11): a dark glass sheet standing on the table with glowing cream proof lines (word dashes); block 2 is the
// central paragraph whose 8 lines become the full-frame proof lines at the end. o.lit(i) 0..1 per line, o.join 0..1 closes the gaps
const PANEL = { x: 960, y: 450, w: 560, h: 380 };
const ZEND = 3.2;                                     // the camera's last zoom into the panel (09.11)
const ISO = [380, 426, 471, 517, 563, 609, 654, 700];  // builder C's isobars start here (08.01)
const PLINES = (() => { const out = [], cy = PANEL.y; ISO.forEach((y, i) => out.push({ y: cy + (y - 540) / ZEND, blk: 1, i }));
  for (let i = 0; i < 6; i++) out.push({ y: PANEL.y - PANEL.h / 2 + 34 + i * 16, blk: 0, i }); for (let i = 0; i < 6; i++) out.push({ y: PANEL.y + PANEL.h / 2 - 36 - i * 16, blk: 2, i }); return out; })();
function proofLine(ctx, x0, x1, y, lw, a, join, seed, col = P.cream) {
  if (a <= 0) return; const r = prng(seed); let x = x0; ctx.save(); ctx.strokeStyle = rgba(col, a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath();
  while (x < x1) { const len = 18 + r() * 60, gap = (8 + r() * 10) * (1 - join); ctx.moveTo(x, y); ctx.lineTo(Math.min(x1, x + len + (join > .98 ? gap + 2 : 0)), y); x += len + gap; }
  ctx.stroke(); ctx.restore();
}

// ======================================================================= the shots
export default function (Tm, R) {
  const LB = [825, 400, 270, 210];   // 10.01: the centre light box of the long row (world)
  const ZS = 2.4, CY0 = LB[1] + LB[3] / 2;   // the start camera on that box: the stamp keeps Z.16's screen spot
  const stampW = [960, CY0 + (STAMP_Z16.y - 540) / ZS], stampS = STAMP_Z16.size / ZS;
  const CARD = (i) => [960 + (i - 1) * 330 - 88, 250, 176, 99];   // 10.03: the picture cards over the three women (world = screen at start)
  const RM = 2600;   // 10.03–10.06: the reading room in Malmö lies to the right (world x offset)
  const REPORT = [RM + 120, 690, 300, 170];   // 10.06: the report on the desk (world), its window opens the clip
  return [
    // 10.01 HARD CUT (mid-roll 4): the stamp NORMAL on a light box, same spot as on star 1; it lifts off the picture; "Ten" pulls back:
    // a long row of light boxes, one chair after another empty, only one doctor (amber) reads; the boxes light along the row
    shot({ id: '10.01', type: 'M', pre: mrPre('10.01', 4), push: .02, c0: [960, CY0, ZS], cam: [[['Ten', -.2], 960, 520, 1.0, 2.0], ['few', 1010, 540, .8, 1.8]],
      bg: (ctx, t, s) => {
        room(ctx, t, { lamp: [1320, 470, 760, .3] });
        ctx.fillStyle = '#211b46'; ctx.fillRect(-1400, 690, 4800, 18); ctx.fillStyle = rgba(GOLD.lit, .16); ctx.fillRect(-1400, 690, 4800, 2);   // the long desk
        const tl = at(s, 'Ten');
        for (let i = -4; i <= 4; i++) { const x = LB[0] + i * 340, o1 = i === 0 ? 1 : span(t, tl + Math.abs(i) * .12 - .1, tl + Math.abs(i) * .12 + .5); lbox(ctx, x, LB[1], LB[2], LB[3], t, { on: .25 + .75 * o1 });
          if (i !== 1) chair(ctx, x + LB[2] / 2, 830, 1, { a: .9 }); }
        const dk = on(t, s, 'doctors', .6); woman(ctx, LB[0] + 340 + LB[2] / 2 - 30, 836, 300, { pose: 'stand', view: 'back', dir: -1, look: .35, glow: 1 + 1.2 * dk });
      },
      els: [FN('10.01', (ctx, t, u, s) => { const lf = span(t, s.a + .55, s.a + 1.7); stampWord(ctx, 'NORMAL', stampW[0], stampW[1], 1, { size: stampS, rot: STAMP_Z16.rot, lift: sineIO(lf) }); }, { d: .01 })],
      fg: (ctx, t, s) => pnAt(ctx, t, s, 'Ten', 10, 300, 300, ['10.02', -.6]),
      out: PORT(LB, { lead: .45, dur: 1.05 }) }),
    // 10.02 through that box into the next: the same light box, the camera pulls back: Sweden draws itself on the left, a stream of small
    // picture cards runs from the map to the box; under it two places: one reader (amber) and the second place empty (dashed); "twice"
    shot({ id: '10.02', type: 'E', push: .02, c0: [1200, 445, 2.25], cam: [['Sweden', 960, 520, 1.0, 1.9]],
      bg: (ctx, t, s) => {
        room(ctx, t, { lamp: [1200, 420, 800, .22] });
        const sk = span(t, at(s, 'Sweden') - .1, at(s, 'Sweden') + 1.6), pts = swe(480, 540, 40);
        if (sk > 0) { const n = Math.max(2, Math.ceil(pts.length * sineIO(sk))); ctx.save(); ctx.globalAlpha *= clamp(sk * 2 - 1); ctx.fillStyle = rgba('#3a4a8a', .35); ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.fill(); ctx.restore();
          glowPath(ctx, pts.slice(0, n), P.cream, 3, .85, { gw: 3 }); }
        capAt(ctx, t, s, 'SWEDEN', 480, 222, 'Sweden', null, { size: 26, col: INK.text });
        lbox(ctx, 1065, 340, 270, 210, t, { on: 1 });
        // the stream of pictures from the map to the box (every mammogram)
        const tk = at(s, 'every'); for (let i = 0; i < 14; i++) { const ph = ((t - tk) * .55 + i / 14) % 1; if (t < tk - .4 || ph < 0) continue; const k = clamp((t - tk + .4) * 1.5), x = lerp(560, 1060, ph), y = lerp(560, 450, ph) - Math.sin(ph * Math.PI) * 60;
          ctx.save(); ctx.globalAlpha *= k * Math.sin(ph * Math.PI); ctx.fillStyle = '#dfe8ff'; rr(ctx, x - 16, y - 11, 32, 22, 3); ctx.fill(); mammo(ctx, x - 14, y - 9, 13, 18, t); mammo(ctx, x + 1, y - 9, 13, 18, t, { flip: true }); ctx.restore(); }
        // two readers: one there, the second place empty
        const rk = on(t, s, 'doctors', .7), tw = at(s, 'twice'); woman(ctx, 1110, 830, 250, { pose: 'stand', view: 'back', dir: 1, look: .3, a: rk });
        chair(ctx, 1290, 830, .9, { dash: true, a: on(t, s, 'twice', .5) }); ghostFig(ctx, 1290, 830, 250, on(t, s, ['twice', -.3], .6) * (.6 + .4 * Math.cos((t - tw) * 5) * (t > tw ? Math.exp(-(t - tw) * .8) : 0)));
        const ek = span(t, tw + .1, tw + .9); if (ek > 0 && ek < 1) halo(ctx, 1290, 700, 160, .5 * Math.sin(Math.PI * ek), '#cfdcff', '#ffffff');
      },
      out: PULL([CARD(1)[0], CARD(1)[1], CARD(1)[2], CARD(1)[3]], { lead: .5, dur: 1.1 }) }),
    // 10.03 out of one picture card: it hangs over a woman (amber); on "sister" and "mother" two more; "someone has to read" the cards fly
    // right, the camera follows them into the reading room in Malmö (10.04): Kristina Lång at the light boxes, her name · 10.05 the machine
    // (cyan disc) glides in and takes the empty second chair beside her, a scan line runs over the picture · 10.06 her amber hand on the
    // report on the desk; its window opens into the clip (or the scene slides on to the quote card)
    shot({ id: '10.03', type: 'M', push: .02, c0: [960, 540, 1.0],
      cam: [[['someone', .1], RM + 860, 540, 1.0, 1.9], ['Kristina', RM + 820, 520, 1.12, 2.2], ['machine', RM + 960, 520, 1.06, 1.6], ['researchers', REPORT[0] + 260, 640, 1.5, 2.4]],
      bg: (ctx, t, s) => {
        room(ctx, t, { lamp: [RM + 760, 420, 900, .3] });
        // the three women (wife in the middle: her card is the one we came out of)
        const ins = [on(t, s, 'sister', .6), 1, on(t, s, 'mother', .6)], wl = on(t, s, 'wife', .6);
        for (let i = 0; i < 3; i++) { const a = i === 1 ? .55 + .45 * wl : ins[i]; woman(ctx, 960 + (i - 1) * 330, 860, 360, { pose: 'stand', dir: i === 0 ? 1 : -1, look: .25, a, glow: 1 + .6 * (i === 1 ? wl : ins[i]) }); }
        // the reading room: wall boxes, desk, Kristina, her chair, the second chair (empty until the machine takes it)
        ctx.fillStyle = '#211b46'; ctx.fillRect(RM - 200, 690, 1800, 18); ctx.fillStyle = rgba(GOLD.lit, .16); ctx.fillRect(RM - 200, 690, 1800, 2);
        const tm = at(s, 'machine'), sc = span(t, tm + .9, tm + 2.6);
        lbox(ctx, RM + 470, 330, 270, 210, t, { on: 1, mark: 0 }); lbox(ctx, RM + 830, 330, 270, 210, t, { on: 1, scan: sc, scan2: sc });
        const mk = on(t, s, 'machine', 1.1); chair(ctx, RM + 1180, 830, .95, { dash: true, a: (1 - mk) * .9 }); chair(ctx, RM + 1180, 830, .95, { a: mk });
        woman(ctx, RM + 640, 836, 330, { pose: on(t, s, 'tests', .6) > .5 ? 'point' : 'stand', dir: 1, look: .2, glow: 1.3 });
        const dx = lerp(RM + 1750, RM + 1180, expoOut(mk)), dy = 640 - 24 * Math.sin(Math.PI * mk) + 4 * Math.sin(t * 1.3); disc(ctx, dx, dy, 52, t, { a: clamp(mk * 3) });
        // the report on the desk: lines, a box ticked by her hand on "makes the call"
        const [rx, ry, rw, rh] = REPORT; ctx.save(); ctx.translate(rx + rw / 2, ry + rh / 2); ctx.rotate(-.03); ctx.fillStyle = PAPER.lit; rr(ctx, -rw / 2, -rh / 2, rw, rh, 6); ctx.fill();
        ctx.fillStyle = rgba(PAPER.ink2, .55); for (let i = 0; i < 5; i++) ctx.fillRect(-rw / 2 + 24, -rh / 2 + 26 + i * 24, rw * (.55 + .3 * H01(i + 70)), 4);
        mammo(ctx, rw / 2 - 96, -rh / 2 + 20, 72, 92, t); const ck = on(t, s, 'makes', .5); ctx.strokeStyle = rgba(PAPER.ink, .8); ctx.lineWidth = 3; ctx.strokeRect(-rw / 2 + 24, rh / 2 - 44, 24, 24);
        if (ck > 0) glowPath(ctx, [[-rw / 2 + 28, rh / 2 - 32], [-rw / 2 + 35, rh / 2 - 24], [-rw / 2 + 28 + 22 * ck, rh / 2 - 32 - 18 * ck]].slice(0, ck > .4 ? 3 : 2), AMBER.base, 4, .95, { glow: false }); ctx.restore();
        const hk = on(t, s, 'still', .9); if (hk > 0) K.hand(ctx, rx + 70, ry + rh - 40, 44, 2.35, hk);
        // the flying cards: from over the heads to the light boxes, in order
        const tf = at(s, 'someone'); for (let i = 0; i < 3; i++) { const vis = i === 1 ? 1 : ins[i]; if (vis <= 0) continue; const k = quartIO(span(t, tf + i * .15, tf + 1.6 + i * .15)), [x0, y0, w0, h0] = CARD(i);
          const x1 = RM + 470 + (i === 2 ? 360 : i === 1 ? 180 : 0) + 47, y1 = 360, x = lerp(x0, x1, k), y = lerp(y0, y1, k) - Math.sin(Math.PI * k) * 140, a = vis * (1 - span(k, .85, 1));
          if (a <= 0) continue; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#dfe8ff'; rr(ctx, x - 6, y - 6, w0 + 12, h0 + 12, 6); ctx.fill(); mammo(ctx, x, y, w0 / 2 - 2, h0, t); mammo(ctx, x + w0 / 2 + 2, y, w0 / 2 - 2, h0, t, { flip: true }); ctx.restore(); }
      },
      els: [K.NAME('Kristina', 'Kristina Lång', 'MALMÖ', { x: RM + 320, y: 250, size: 72, to: ['machine', -.4] })],
      out: toClip([660, 300, 600]) }),
    // C3e the quote card in the ERSATZ take (the narrator reads it): JESSIE GOMMERS · MASAI TRIAL, the ORIGINAL wording ("… AI is not
    // taking over." — the narrator spells out "artificial intelligence"), source AP ARCHIVE · 9 FEB 2026
    shot({ id: 'C3e', type: 'C', push: .03, bg: K.night([1150, 470, 1100, .42], { stars: 30 }),
      els: [FN('C3e', (ctx, t, u, s) => {
        const k = rise(u), px = 170, py = 410; ctx.fillStyle = rgba(GOLD.lit, k); ctx.fillRect(px - 26, py - 52, 5, 220 * k);
        big(ctx, 'Jessie Gommers', px, py, 50, u); caps(ctx, 'MASAI TRIAL', px + 2, py + 48, span(u, .25, 1), { size: 18 }); caps(ctx, 'AP ARCHIVE · 9 FEB 2026', px + 2, py + 100, span(u, .4, 1), { size: 15, col: INK.faint });
        const t0 = at(s, 'C3e'), t1 = s.r('10.07'); const ws = s.T.words.filter((w) => w.s >= t0 - .05 && w.s < t1 - .02); const words = [];
        for (let i = 0; i < ws.length; i++) { let w = ws[i].w.replace(/^"/, '').replace(/"([.,!?]?)$/, '”$1'); if (/^artificial$/i.test(w) && ws[i + 1] && /^intelligence/i.test(ws[i + 1].w)) { w = 'AI' + ws[i + 1].w.replace(/^intelligence/i, '').replace(/"([.,!?]?)$/, '”$1'); i++; }
          words.push([w, ws[i - (w.startsWith('AI') ? 1 : 0)].s, /radiologist/i.test(w) ? .9 : 0]); }
        const size = 60, wmax = 1080; let lines = 1, xx = 0; for (const [w] of words) { const ww = measure(w + ' ', size, true); if (xx + ww > wmax && xx > 0) { lines++; xx = 0; } xx += ww; }
        K.quoteCard(ctx, t, { x: 700, y: 470 - (lines - 1) * size * 1.2 / 2 + size * .3, w: wmax, size, words });
      }, { d: .7 })],
      out: SLIDE(-1) }),
    // 10.07 the trial's report opens on the desk (cover flips), the result page · 10.08 the camera moves into its chart: 100 dots, 74 light
    // amber, "74 / 100" · 10.09 six more: "80 / 100"; the small counter of healthy women called back stays the same (= ) · 10.10 * the six
    // new dots rise as six small gold women · 10.11 "Found.": warm light, each gets a gold ring; iris from one ring into your chest (9)
    shot({ id: '10.07', type: 'M', push: .02, c0: [960, 560, .95], cam: [['reported', 960, 540, 1.0, 1.6], ['machine', G10.x - 110, G10.y, 2.15, 2.0], ['six', G10.x - 60, G10.y + 30, 2.4, 1.6]],
      bg: (ctx, t, s) => {
        room(ctx, t, { lamp: [960, 380, 900, .26 + .3 * on(t, s, 'Found', 1.2)], floor: 900 });
        ctx.fillStyle = '#1d1840'; ctx.fillRect(-400, 820, 2800, 400);
        // the report: left page (lines), right page (the dot chart); the cover flips open on "reported"
        const fk = quartIO(span(t, at(s, 'reported') - .2, at(s, 'reported') + .9));
        ctx.fillStyle = rgba('#000', .35); rr(ctx, 560, 262, 820, 560, 10); ctx.fill();
        ctx.fillStyle = PAPER.lit; rr(ctx, 960, 250, 400, 560, 6); ctx.fill(); ctx.fillStyle = lin(ctx, 960, 0, 1000, 0, [[0, rgba('#000', .18)], [1, rgba('#000', 0)]]); ctx.fillRect(960, 250, 40, 560);
        if (fk > .5) { ctx.fillStyle = PAPER.lit; rr(ctx, 560, 250, 400, 560, 6); ctx.fill(); ctx.fillStyle = rgba(PAPER.ink2, .5); for (let i = 0; i < 5; i++) ctx.fillRect(600, 330 + i * 30, 300 * (.6 + .35 * H01(i + 40)), 5);
          ctx.fillStyle = PAPER.ink; ctx.fillRect(600, 290, 200, 10); }
        // the chart: 100 dots on the right page
        const t74 = at(s, 'seventy-four'), t80 = at(s, 'eighty'), t6 = at(s, 'six'), tf = at(s, 'Found');
        if (fk > .3) for (let i = 0; i < 100; i++) { const [x, y] = dotP(i); const lit74 = i < 74 ? span(t, t74 - .3 + i * .012, t74 + .1 + i * .012) : 0, lit80 = i >= 74 && i < 80 ? span(t, t80 - .1 + (i - 74) * .08, t80 + .3 + (i - 74) * .08) : 0;
          const rise6 = i >= 74 && i < 80 ? span(t, t6 - .1 + (i - 74) * .09, t6 + .7 + (i - 74) * .09) : 0;
          if (rise6 > 0) { ctx.fillStyle = mixHex('#c9cede', AMBER.lit, 1 - rise6); ctx.beginPath(); ctx.arc(x, y, 11 * (1 - rise6), 0, 7); ctx.fill(); continue; }
          const l = Math.max(lit74, lit80); ctx.fillStyle = mixHex('#c9cede', i >= 74 ? GOLD.lit : AMBER.lit, l); if (l > 0) halo(ctx, x, y, 20, .25 * l, i >= 74 ? GOLD.base : AMBER.base, i >= 74 ? GOLD.core : AMBER.lit); ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fill(); }
        // the numbers on the left page (ink), as said: 74 / 100 → 80 / 100 → 6; the callbacks of healthy women: the same before and after (=)
        const lab = (str, y, size, u, col) => { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); T(ctx, str, 760, y + (1 - rise(u)) * 16, { size, serif: true, col, align: 'center' }); ctx.restore(); };
        const u74 = clamp((t - t74 + .05) / .7) * (1 - on(t, s, 'eighty', .35)), u80 = clamp((t - t80 + .1) / .7) * (1 - on(t, s, 'six', .4)), u6 = clamp((t - t6 + .05) / .7);
        lab('74 / 100', 560, 84, u74, PAPER.ink); lab('80 / 100', 560, 84, u80, PAPER.ink); lab('6', 590, 140, u6, '#a8720f');
        const ck = on(t, s, 'calling', .6) * (1 - on(t, s, 'six', .4)); if (ck > 0) { ctx.save(); ctx.globalAlpha *= ck; for (let c = 0; c < 2; c++) for (let j = 0; j < 3; j++) { const x = 690 + c * 140 + (j - 1) * 20, y = 640; ctx.fillStyle = rgba(PAPER.ink2, .7); ctx.beginPath(); ctx.arc(x, y - 20, 6, 0, 7); ctx.fill(); rr(ctx, x - 6, y - 11, 12, 20, 4); ctx.fill(); }
          ctx.fillStyle = '#a8720f'; ctx.fillRect(748, 618, 24, 4); ctx.fillRect(748, 628, 24, 4); ctx.restore(); }
        if (fk < 1) { ctx.save(); ctx.translate(960, 0); ctx.scale(Math.cos(Math.PI * fk) * (fk < .5 ? 1 : 1), 1); ctx.fillStyle = fk < .5 ? '#2b3a7a' : PAPER.body; rr(ctx, 0, 250, 400, 560, 6); ctx.fill();
          if (fk < .5) { ctx.fillStyle = rgba(GOLD.lit, .85); ctx.fillRect(60, 360, 280, 4); ctx.fillRect(60, 600, 280, 4); } ctx.restore(); }
      },
      els: [FN('six', (ctx, t, u, s) => { const t6 = at(s, 'six'), tf = at(s, 'Found'); for (let i = 74; i < 80; i++) { const [x, y] = dotP(i), k = span(t, t6 - .1 + (i - 74) * .09, t6 + .7 + (i - 74) * .09), yy = y + 14 - 18 * expoOut(k);
          goldWoman(ctx, x, yy, 44, k, 1 + .8 * on(t, s, 'Found', .5)); const rk = span(t, tf - .05 + (i - 74) * .07, tf + .5 + (i - 74) * .07);
          if (rk > 0) { ctx.save(); halo(ctx, x, yy - 20, 34, .35 * rk, GOLD.base, GOLD.core); ctx.strokeStyle = '#b07a14'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(x, yy - 20, 21, -Math.PI / 2, -Math.PI / 2 + 6.284 * sineIO(rk)); ctx.stroke(); ctx.restore(); } } }, { d: .01 })],
      out: IRIS(dotP(76)[0], dotP(76)[1] - 24, 21, { lead: .45, dur: 1.0 }) }),
    // 09.01 out of the gold ring: the gold point sits in your chest (you as a silhouette against the turning night); "inside every atom"
    // the camera dives into the point: cells, a lattice, the atom · 09.02 the core of gold balls, pale shells · 09.03 glowing bands hold the
    // balls · 09.04 * the bands go out, the balls drift apart … and snap back, the bands flare again
    shot({ id: '09.01', type: 'M', push: 0, c0: [960, 540, 1.0],
      bg: (ctx, t, s) => {
        const zk = sineIO(span(t, at(s, 'inside') - .2, at(s, 'body') + .5)), Z = Math.exp(lerp(0, Math.log(120), zk)), cx = 960, cy = 540;
        const tc = at(s, 'tiny core'), zc = sineIO(span(t, tc - .3, tc + 1.8));   // after "tiny core" the camera goes on into the core
        ctx.save(); ctx.translate(cx, cy); ctx.scale(Z, Z); ctx.translate(-cx, -cy);
        if (Z < 30) { sky(ctx, t, { dawn: DAWN }); const ya = clamp(1 - (Z - 4) / 6); if (ya > 0) { K.youA(ctx, 960, 540 + .72 * 820, 820, { pose: 'stand', view: 'back', back: .9, look: .3, a: ya }); halo(ctx, cx, cy, 60, .9 * ya, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 7); ctx.fill(); } }
        ctx.restore();
        // cells (Z 3..30) and a lattice of molecules (Z 15..90), each drawn at its own scale around the point
        const cellA = clamp((Z - 3) / 3) * clamp((30 - Z) / 8); if (cellA > 0) { const sc = Z / 12; ctx.save(); ctx.globalAlpha *= cellA; ctx.fillStyle = mixHex('#1a1450', '#3a2450', .5); ctx.fillRect(0, 0, W, H);
          for (let i = 0; i < 26; i++) { const q = i * 2.4, d = 40 + (i % 7) * 60, x = cx + Math.cos(q) * d * sc, y = cy + Math.sin(q) * d * sc, r = (26 + 12 * H01(i + 4)) * sc; ctx.strokeStyle = rgba(AMBER.lit, .35); ctx.lineWidth = 3; ctx.fillStyle = rgba('#5a3a6a', .4); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
            ctx.fillStyle = rgba(AMBER.lit, .4); ctx.beginPath(); ctx.arc(x + r * .2, y - r * .1, r * .3, 0, 7); ctx.fill(); } ctx.restore(); }
        const latA = clamp((Z - 15) / 10) * clamp((95 - Z) / 25); if (latA > 0) { const sc = Z / 50; ctx.save(); ctx.globalAlpha *= latA; ctx.fillStyle = '#0a0b2a'; ctx.fillRect(0, 0, W, H);
          for (let gx = -6; gx <= 6; gx++) for (let gy = -4; gy <= 4; gy++) { const x = cx + gx * 70 * sc, y = cy + gy * 70 * sc; if (gx || gy) { ctx.fillStyle = rgba('#cfd8f0', .55); ctx.beginPath(); ctx.arc(x, y, 9 * sc, 0, 7); ctx.fill(); } } ctx.restore(); }
        // the atom
        const aA = clamp((Z - 60) / 40); if (aA > 0) {
          ctx.save(); ctx.globalAlpha *= aA; ctx.fillStyle = '#07081f'; ctx.fillRect(0, 0, W, H); const sc = (Z / 120) * lerp(1, 2.6, zc), R = 95 * sc;
          shells(ctx, cx, cy, R, t, (1 - zc * .7)); halo(ctx, cx, cy, R * 3.4, .35, GOLD.base, GOLD.core);
          const tb = at(s, 'holds'), tg = at(s, 'grip'), tfa = at(s, 'fly apart'), tsn = tfa + .75;
          const bands = span(t, tb - .2, tb + .8) * (1 - span(t, tg - .3, tg + .2)) + span(t, tsn, tsn + .25) * (t > tsn ? 1 : 0);
          const apart = t < tsn ? .9 * sineIO(span(t, tg + .1, tfa + .55)) : .9 * Math.max(0, 1 - back(clamp((t - tsn) / .35)));
          const flick = t > tg - .3 && t < tg + .2 ? (Math.sin(t * 60) > 0 ? 1 : .3) : 1;
          coreBalls(ctx, cx, cy, R, t, { apart, bands: clamp(bands) * flick, flash: span(t, tsn, tsn + .1) * (1 - span(t, tsn + .1, tsn + .9)) });
          ctx.restore(); }
      },
      fg: (ctx, t, s) => pnAt(ctx, t, s, 'Nine', 9, 300, 300, ['inside', .3]),
      out: PULL([1210, 236, 192, 108], { lead: .5, dur: 1.15 }) }),
    // 09.05 out of the chalk sketch of the core: a physicist (amber) at the blackboard, the equations in chalk · 09.06 the equals sign
    // breaks open, a dashed empty box below: the place for the proof · 09.07 the room goes dark (the institute), the disc arrives and writes
    // long glowing proof pages into the box and on down the board
    shot({ id: '09.05', type: 'M', push: .025, c0: [960, 540, 1.0], cam: [['nobody', 900, 520, 1.08, 2.0], ['system', 1010, 560, 1.0, 2.2]],
      bg: (ctx, t, s) => {
        const dk = on(t, s, '09.07', 1.6);
        room(ctx, t, { lamp: [400, 380, 800, .3 * (1 - .7 * dk)] }); if (dk > 0) { ctx.fillStyle = rgba('#03041a', .45 * dk); ctx.fillRect(-W, -H, W * 3, H * 3); }
        // the board
        ctx.fillStyle = '#3b2c22'; rr(ctx, 368, 158, 1184, 544, 8); ctx.fill(); ctx.fillStyle = lin(ctx, 0, 170, 0, 690, [[0, '#14211f'], [1, '#0f1a19']]); ctx.fillRect(380, 170, 1160, 520);
        ctx.fillStyle = rgba('#ffffff', .012); for (let i = 0; i < 9; i++) ctx.fillRect(380 + i * 140, 170, 60, 520);
        ctx.fillStyle = '#3b2c22'; ctx.fillRect(380, 690, 1160, 14);
        // the chalk sketch of the core (the pull came out of it): circles packed
        ctx.save(); ctx.strokeStyle = rgba('#e9ecf7', .75); ctx.lineWidth = 2.5; for (const [x, y] of CORE) { ctx.beginPath(); ctx.arc(1306 + x * 32, 290 + y * 32, 12, 0, 7); ctx.stroke(); }
        ctx.strokeStyle = rgba('#e9ecf7', .3); ctx.beginPath(); ctx.ellipse(1306, 290, 80, 30, .3, 0, 7); ctx.stroke(); ctx.restore();
        // the equations (chalk, written on "equations"): D_μ F^μν = 0; the equals sign breaks on "nobody"
        const ek = span(t, at(s, 'equations') - .2, at(s, 'equations') + 1.3), gp = sineIO(span(t, at(s, 'nobody') - .1, at(s, 'nobody') + .7));
        const xe = chalk(ctx, [['D', 0], ['μ', 's'], [' F', 0], ['μν', 'u']], 470, 330, 92, ek * 1.5);
        if (ek > .55) { const ex = xe + 34, ek2 = clamp((ek - .55) / .2); ctx.save(); ctx.strokeStyle = rgba('#e9ecf7', .9); ctx.lineWidth = 6; ctx.lineCap = 'round';
          for (const yy of [306, 330]) { ctx.beginPath(); ctx.moveTo(ex, yy - gp * (yy < 320 ? 10 : -10)); ctx.lineTo(ex + 40 * ek2 - gp * 10, yy - gp * (yy < 320 ? 10 : -10)); ctx.moveTo(ex + 80 * ek2, yy - gp * (yy < 320 ? 10 : -10)); ctx.lineTo(ex + 40 * ek2 + gp * 10, yy - gp * (yy < 320 ? 10 : -10)); ctx.stroke(); }
          ctx.restore(); chalk(ctx, [['0', 0]], ex + 112, 330, 92, clamp((ek - .75) / .25)); }
        // the empty place for the proof (dashed), pulsing on "proved" and "add up"
        const bk = on(t, s, 'proved', .6), pu = .55 + .45 * Math.max(Math.exp(-Math.abs(t - at(s, 'proved')) * 2), Math.exp(-Math.abs(t - at(s, 'add up')) * 2));
        if (bk > 0) { ctx.save(); ctx.globalAlpha *= bk; ctx.strokeStyle = rgba(P.cream, .8 * pu); ctx.lineWidth = 3; ctx.setLineDash([14, 10]); ctx.strokeRect(470, 410, 600, 250); ctx.setLineDash([]); ctx.restore(); }
        // 09.07 the disc writes the proof: glowing lines run from the disc into the box, page after page
        const mk = on(t, s, 'system', 1.0), wk = span(t, at(s, 'wrote') - 1.2, at(s, 'they do') + .3);
        disc(ctx, lerp(1900, 1380, expoOut(mk)), 540 + 6 * Math.sin(t * 1.4), 50, t, { a: clamp(mk * 2), think: 1 });
        if (wk > 0) { for (let i = 0; i < 11; i++) { const lk = clamp(wk * 12 - i); if (lk <= 0) continue; proofLine(ctx, 494, 494 + 552 * lk, 436 + i * 20, 3, .85, 0, 300 + i); }
          const sk = clamp(wk * 1.2); for (let i = 0; i < 4; i++) { const ph = ((t * .8 + i / 4) % 1); ctx.fillStyle = rgba(CYAN.core, .7 * sk * Math.sin(Math.PI * ph)); ctx.fillRect(lerp(1330, 1080, ph), 480 + i * 34 + Math.sin(ph * 6) * 6, 30, 3); } }
        const ak = on(t, s, 'physicist', .8); personW(ctx, 300, 880, 430, { pose: on(t, s, 'equations', .5) > .5 ? 'point' : 'stand', dir: 1, look: .25, a: .4 + .6 * ak, glow: 1.2 * (1 - .5 * dk) });
      },
      out: PORT([470, 410, 600, 250], { lead: .5, dur: 1.1 }) }),
    // 09.08 through the proof into the institute: the proof stands as a glowing sheet on a table, five physicists (amber) around it light up
    // one by one; "David Gross": his name · 09.09 they stand apart (independent); "NOVEMBER" and a gold check on the sheet · 09.10 they lean
    // in; parts of the proof stay dark · 09.11 the machine beside the glowing proof; the camera goes into the sheet: its middle lines become
    // the full-frame proof lines (y 380–700), the gaps close, and they wipe on into C's isobars
    shot({ id: '09.08', type: 'M', push: 0, c0: [PANEL.x, PANEL.y, 1.55], cam: [['Five', 960, 520, .95, 2.2], ['understand', 960, 500, 1.15, 1.8], [['09.11', .45], PANEL.x, PANEL.y, ZEND, 1.5]],
      bg: (ctx, t, s) => {
        room(ctx, t, { lamp: [960, 420, 900, .22], floor: 860 }); ctx.fillStyle = rgba('#03041a', .35); ctx.fillRect(-W, -H, W * 3, H * 3);
        const nk = on(t, s, 'November', 1.2); if (nk > 0) halo(ctx, 1500, 200, 900, .18 * nk, AMBER.base, '#ffd890');   // November light through a window
        ctx.fillStyle = '#241c44'; ctx.fillRect(470, 700, 980, 22); ctx.fillStyle = rgba(GOLD.lit, .18); ctx.fillRect(470, 700, 980, 2); ctx.fillStyle = '#120f2a'; ctx.fillRect(510, 722, 18, 160); ctx.fillRect(1392, 722, 18, 160);
        // the proof sheet
        const { x, y, w, h } = PANEL, x0 = x - w / 2 + 34, x1 = x + w / 2 - 34; halo(ctx, x, y, w * .9, .3, '#cfdcff', '#eef4ff');
        ctx.fillStyle = rgba('#0a1030', .92); rr(ctx, x - w / 2, y - h / 2, w, h, 8); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#1c1840'; ctx.fillRect(x - 60, y + h / 2, 120, 700 - y - h / 2);
        const dkk = on(t, s, 'understand', 1.0) * (1 - on(t, s, ['09.11', .5], .8)), join = span(t, at(s, 'wrote') + .3, at(s, 'wrote') + 1.0);
        for (const L of PLINES) { const dark = L.blk !== 1 && (L.i % 3 === 1) ? dkk : L.blk === 1 && (L.i === 2 || L.i === 5) ? dkk : 0;
          proofLine(ctx, x0, x1, L.y, L.blk === 1 ? 2.2 / ZEND * 1.6 : 2.2, .8 * (1 - .85 * dark), L.blk === 1 ? join : 0, 500 + L.blk * 20 + L.i); }
        // NOVEMBER check
        const ck = span(t, at(s, 'holds') - .1, at(s, 'holds') + .6); if (ck > 0) { const cx = x + w / 2 - 70, cy = y - h / 2 + 70; halo(ctx, cx, cy, 80, .6 * ck, GOLD.base, GOLD.core);
          glowPath(ctx, [[cx - 26, cy], [cx - 8, cy + 20], [cx + 30, cy - 26]].slice(0, ck > .45 ? 3 : 2).map((p, i) => (i === 2 ? [lerp(cx - 8, p[0], clamp((ck - .45) / .55)), lerp(cy + 20, p[1], clamp((ck - .45) / .55))] : p)), GOLD.lit, 6, .95, { gw: 4 }); }
        // five physicists: two left, three right; they light up on "Five"; "independent": they step apart; "understand": they lean in
        const tf = at(s, 'Five'), ap = on(t, s, 'independent', .8) * (1 - on(t, s, 'understand', .8)), lean = on(t, s, 'understand', .8);
        const FIG5 = [[430, 1, 360], [580, 1, 330], [1340, -1, 350], [1480, -1, 370], [1620, -1, 340]];
        FIG5.forEach(([fx, d, fh], i) => { const lk = span(t, tf - .1 + i * .18, tf + .5 + i * .18), dx = (i < 2 ? -1 : 1) * ap * (24 + i * 10) - d * lean * 14, gross = i === 1 ? on(t, s, 'David', .6) : 0;
          personW(ctx, fx + dx, 880, fh, { pose: 'stand', dir: d, look: .2 - .15 * lean, lean: .06 * lean, a: .35 + .65 * lk, glow: .6 + 1.2 * lk + 1.4 * gross }); });
        // 09.11 the machine beside the proof
        const mk = on(t, s, 'machine', .9); disc(ctx, x + w / 2 + 90, y - 40 + 5 * Math.sin(t * 1.3), 44, t, { a: mk });
      },
      els: [K.NAME('David', 'David Gross', 'NOBEL PRIZE', { x: 560, y: 300, size: 64, to: ['independent', -.2] }),
        FN('November', (ctx, t, u) => { caps(ctx, 'NOVEMBER', 1270, 230, u, { size: 34, col: GOLD.lit, align: 'center', spacing: .3 }); }, { d: .6, to: ['understand', -.3] })],
      fg: (ctx, t, s) => {   // the last second: the middle paragraph IS the frame: full-width proof lines at C's isobar heights
        const k = span(t, at(s, 'wrote') + .25, at(s, 'wrote') + .95); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = '#070a24'; ctx.fillRect(0, 0, W, H); ctx.restore();
        const join = span(t, at(s, 'wrote') + .3, at(s, 'wrote') + 1.0); ISO.forEach((y, i) => { const lw = 2.2; ctx.save(); ctx.globalAlpha *= k; proofLine(ctx, -300, 2220, y, lw, .55, join, 500 + 20 + i); ctx.restore(); });
      },
      out: { k: 'fn', lead: .35, dur: .9, fn: (ctx, u, dA, dB) => {   // a wipe along the lines: B (the isobars) takes over from left to right
        const e = sineIO(clamp(u)), xw = lerp(-60, W + 60, e); dA(ctx); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, xw, H); ctx.clip(); dB(ctx); ctx.restore();
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, xw - 40, 0, xw + 6, 0, [[0, rgba(GOLD.lit, 0)], [1, rgba(GOLD.lit, .55 * (1 - e * e))]]); ctx.fillRect(xw - 40, 0, 46, H); ctx.restore(); } } }),
  ];
}
