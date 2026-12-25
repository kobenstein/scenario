// Film 101 kit · "Spirituality in 2050 If We Get AI Right" · owned by the LEAD (builders import, never edit; wishes go into the report, own
// helpers into lib/f101_b1.mjs / f101_b2.mjs / f101_b3.mjs). Base: lib/f95_kit.mjs (camera view(), you(), others(), the machine disc,
// discHead, unitGrid, hbars, band, plate, nameCard, postCard, doc, phone, stamp, source, question, the carriers portal / pull / iris / slide /
// revealFn / panFn) on lib/base_kit.mjs + lib/f10_editorial.mjs (palette P, du() = a figure in the yellow coat, person(), finish()).
// Gallery: node tools/kit101.mjs /tmp/claude-0/f101/kit
// NOT FOR THIS FILM (they are #95's pictures, docs/shots.md §4): roadView, roadMap, milestone, lever, switchCard, priceTag, bill, yearCounter,
//   kitchenTable, street2050, rider, riderStreet, council, parliament, timeStrip. tools/check101.sh greps for them.
// RULES for every draw function in this film:
//   · pure function of t, seeded randomness only (prng), no canvas / pattern / gradient cache across frames that depends on t
//   · NEVER ctx.setTransform / resetTransform (the carriers wrap whole shots in ctx.transform); use save / translate / scale / restore
//   · design space 1920×1080; the subtitle band (y > 860) carries no type and no key object; top left (x < 1160, y < 100) = HUD tag,
//     top right (x > 1500, y < 170) = the CLOCK (scenes/hud.mjs)
//   · colour code (docs/MOTION.md §4): you and your granddaughter = the yellow coats (NOBODY else wears yellow) · the question, the human,
//     traditions, the candle = gold · A.I. = cyan (the disc with rings, the chip; never a robot, never an eye) · institutions, statistics =
//     pale steel · evidence (articles, law pages, chat windows) = cream paper, indigo ink · chapter colours WAYC[1..4].
//     NO red, NO pink, NO logos, NO flags, NO faces, NO clock faces, nobody kneels or bows.
//   · figures stand or sit upright (REGELN §13.14); people are editorial silhouettes without faces
import { Path2D } from '@napi-rs/canvas';
import * as K from './f95_kit.mjs';
export * from './f95_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, rad, lin, prng, drift, halo, dust, du, person, stars, T, big, caps, capsW, wrap, measure, rise, maskLine, GOLD, CYAN, STEEL, NIGHT, INK, PAPER, machine, view, glowText } = K;

// ======================================================================= palette and fixed places (docs/MOTION.md §4, §6)
// QG = the golden question (thumbnail A's bubble): bright core, warm body, amber edge, dark-amber ink for the "?"
export const QG = { core: '#fff7d6', hot: '#ffe59a', body: '#f6c552', edge: '#d8962e', ink: '#a8661a', glow: '#f2b632' };
const QC = { core: '#effcff', hot: '#c8f3ff', body: '#8fe6ff', edge: '#3eb3d6', ink: '#0b5c78', glow: '#8fe6ff' };
const QP = { core: '#fffef2', hot: '#fbf5e4', body: '#efe6cf', edge: '#cbbd9a', ink: '#1b2a66', glow: '#ead295' };
// chapter colours: WAY 1 cyan (the machine's behaviour) · WAY 2 gold (a seat at the table) · WAY 3 star-white (time, the night sky) · WAY 4 violet
export const WAYC = [null, '#8fe6ff', '#f2c35a', '#cfe0ff', '#b59cff'];
export const WAYT = [null, 'NO MACHINE PLAYS ORACLE', 'A SEAT AT THE TABLE', 'TIME THAT HAS TO PRODUCE NOTHING', 'NO SINGLE ANSWER FOR THE WHOLE PLANET'];
// the morning room (the Sunday table): blue world, warm window light
export const MORN = { wall0: '#132358', wall1: '#1c3277', wallLit: '#2d4a95', sun: '#ffe7a8', beam: '#ffd88a', cloth: '#e6d6b0', clothSh: '#7a6c80', wood: '#2a2347', floor: '#0d163f' };
// fixed places of the seams (MOTION.md §6): builders put their objects exactly here
export const SPOT = { mr1: [960, 470, 200], mr2: [960, 430, 190], flame: [560, 300], band: [300, 1620, 600], ground: 760, lanternX: [480, 800, 1120, 1440], iris14: [960, 380, 130] };

// ======================================================================= the golden question = THE BUBBLE (the film's hero light)
// bubble(ctx, x, y, r, t, o): a speech bubble (r = half height; width 2.36 r) with a tail, lit from inside like thumbnail A.
//   o { u 0..1 (grows in with a soft overshoot; o.pop false = no overshoot), a, col 'gold' | 'cyan' | 'paper', text ('?' default; '' = empty),
//   lines [..] (several lines of serif text instead of '?'; size auto), size, tail angle (rad, default 2.25 = down-left; null = none),
//   glow (1), streak (true: the thumbnail's horizontal haze line), seed, rot, breathe (1: slow float), inkCol }
//   returns { x, y, rx, ry, tip: [x, y] } in the caller's space
export function bubble(ctx, x, y, r, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0 || r <= 0) return null;
  const PAL = o.col === 'cyan' ? QC : o.col === 'paper' ? QP : QG;
  const k = o.pop === false ? sineIO(u) : K.back(u), a = (o.a ?? 1) * clamp(u * 3), br = o.breathe ?? 1;
  const rx = r * 1.18 * k, ry = r * k, th = o.tail === undefined ? 2.25 : o.tail, g = o.glow ?? 1;
  const bx = x + drift(t, r * .025 * br, 3 + (o.seed || 0)), by = y + drift(t, r * .035 * br, 7 + (o.seed || 0));
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(bx, by); ctx.rotate((o.rot ?? 0) + drift(t, .014 * br, 1 + (o.seed || 0)));
  if (g > 0) {
    halo(ctx, 0, 0, rx * 2.6 * Math.sqrt(g), .42 * g, PAL.glow, PAL.core);
    if (o.streak !== false) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.scale(1, .07); ctx.fillStyle = rad(ctx, 0, ry * 6, rx * 3.4, [[0, rgba(PAL.hot, .32 * g)], [.5, rgba(PAL.glow, .1 * g)], [1, rgba(PAL.glow, 0)]]); ctx.beginPath(); ctx.arc(0, ry * 6, rx * 3.4, 0, 7); ctx.fill(); ctx.restore(); }
  }
  const p = new Path2D();
  if (th == null) p.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  else { const gap = .2, tip = [Math.cos(th) * rx * 1.36, Math.sin(th) * ry * 1.5]; p.ellipse(0, 0, rx, ry, 0, th + gap, th - gap + Math.PI * 2); p.quadraticCurveTo(Math.cos(th - .05) * rx * 1.12, Math.sin(th - .05) * ry * 1.12, tip[0], tip[1]); p.closePath(); }
  ctx.fillStyle = rad(ctx, -rx * .32, -ry * .38, rx * 1.55, [[0, PAL.core], [.42, PAL.hot], [.78, PAL.body], [1, PAL.edge]]); ctx.fill(p);
  ctx.save(); ctx.clip(p); ctx.strokeStyle = rgba(PAL.edge, .55); ctx.lineWidth = r * .09; ctx.stroke(p); ctx.restore();
  dust(ctx, 31 + (o.seed || 0), 70, 0, 0, rx * .55, ry * .5, t, .35 * a, PAL.core);
  const ink = o.inkCol || PAL.ink;
  if (o.lines && o.lines.length) {
    const n = o.lines.length, size = o.size ?? Math.min(r * 1.1 / n, ...o.lines.map((s) => rx * 1.55 / Math.max(1, measure(s, 100, true) / 100)));
    o.lines.forEach((s, i) => glowText(ctx, s, 0, (i - (n - 1) / 2) * size * 1.08 + size * .3, { size, serif: true, col: ink, align: 'center', glow: false }));
  } else if ((o.text ?? '?') !== '') {
    const s = o.text ?? '?', size = o.size ?? (s === '?' ? r * 1.25 : Math.min(r * .9, rx * 1.6 / Math.max(1, measure(s, 100, true) / 100)));
    glowText(ctx, s, 0, size * .34, { size, serif: true, col: ink, align: 'center', glow: false });
  }
  ctx.restore();
  return { x: bx, y: by, rx, ry, tip: th == null ? [bx, by + ry] : [bx + Math.cos(th) * rx * 1.36, by + Math.sin(th) * ry * 1.5] };
}

// ======================================================================= the machine in the house: THE FAMILY A.I.
// familyAI(ctx, x, y, r, t, o): the cyan disc (machine(), never an eye) on a slim stand; (x, y) = disc centre. o { a, stand (true), think,
//   look (rad: the side it attends to; null = straight), turn 0..1 (how much it attends: a soft wedge of light toward `look`),
//   listen 0..1 (incoming sound arcs from `look`), glow (1) }. Returns [x, y, r].
export function familyAI(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return [x, y, r];
  ctx.save(); ctx.globalAlpha *= a;
  if (o.stand !== false) {
    ctx.fillStyle = mixHex(NIGHT.d, CYAN.deep, .25); ctx.beginPath(); ctx.moveTo(x - r * .12, y + r * .9); ctx.lineTo(x + r * .12, y + r * .9); ctx.lineTo(x + r * .2, y + r * 1.9); ctx.lineTo(x - r * .2, y + r * 1.9); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, y + r * 1.95, r * .62, r * .13, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba(CYAN.body, .25); ctx.fillRect(x - r * .5, y + r * 1.86, r, 2);
  }
  const tn = clamp(o.turn ?? 0), lk = o.look;
  if (tn > 0 && lk != null) {   // attention: a soft wedge of cyan light toward the person it attends to
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, y); ctx.rotate(lk);
    ctx.fillStyle = lin(ctx, 0, 0, r * 7, 0, [[0, rgba(CYAN.body, .22 * tn)], [1, rgba(CYAN.body, 0)]]);
    ctx.beginPath(); ctx.moveTo(r * .6, -r * .5); ctx.lineTo(r * 7, -r * 2.2); ctx.lineTo(r * 7, r * 2.2); ctx.lineTo(r * .6, r * .5); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  machine(ctx, x, y, r, t, { think: o.think ?? .25, a: 1 });
  if (tn > 0 && lk != null) {   // the bright side of the disc faces where it attends
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x + Math.cos(lk) * r * .5, y + Math.sin(lk) * r * .5, r * .9, [[0, rgba(CYAN.core, .7 * tn)], [1, rgba(CYAN.body, 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
  }
  const li = clamp(o.listen ?? 0);
  if (li > 0 && lk != null) for (let i = 0; i < 3; i++) {   // sound arcs travel IN from the speaker toward the disc
    const ph = (t * .55 + i / 3) % 1, d = lerp(r * 5.5, r * 1.6, ph), al = li * Math.sin(Math.PI * ph) * .7;
    ctx.strokeStyle = rgba(CYAN.body, al); ctx.lineWidth = Math.max(1.5, r * .07); ctx.beginPath(); ctx.arc(x, y, d, lk - .32, lk + .32); ctx.stroke();
  }
  ctx.restore(); return [x, y, r];
}

// ======================================================================= people of this film
// you101(ctx, x, y, h, o): YOU, the grandparent: the yellow raincoat, hood DOWN (thumbnail A), short dark hair. All du() options apply.
export const you101 = (ctx, x, y, h, o = {}) => du(ctx, x, y, h, { pose: 'stand', look: .1, light: 1, back: .35, hood: false, ...o });
// girl(ctx, x, y, h, t, o): YOUR GRANDDAUGHTER: the same yellow coat, hood down, long dark hair that moves a little. h ≈ .7 of an adult.
//   o { dir ±1, turn (-1..1 continuous facing: -1 left … 1 right; overrides dir, flips through a narrow figure), look, armR, armL, a, wind }
//   returns hands { R, L }
export function girl(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return {};
  const tv = o.turn ?? (o.dir ?? 1), dir = tv < 0 ? -1 : 1, sx = Math.max(.18, Math.abs(tv));
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(sx, 1);
  const look = o.look ?? .05, hx = -.012 * look * dir, hy = -.885 - .008 * look, wv = (o.wind ?? 1) * Math.sin(t * 1.3 + x * .01) * .012;
  // the long hair behind the head and over the back (drawn first: the coat's collar sits on it)
  const HAIR = '#2e2148', HAIRL = '#5a4672';
  ctx.fillStyle = HAIR; ctx.beginPath();
  ctx.moveTo(h * (hx - .07 * dir), h * (hy - .02)); ctx.quadraticCurveTo(h * (hx - .12 * dir), h * (hy + .14), h * (hx - .1 * dir + wv), h * (hy + .26));
  ctx.lineTo(h * (hx - .02 * dir + wv), h * (hy + .27)); ctx.quadraticCurveTo(h * (hx + .02 * dir), h * (hy + .12), h * (hx + .05 * dir), h * (hy - .04)); ctx.closePath(); ctx.fill();
  const hands = du(ctx, 0, 0, h, { pose: 'stand', look, light: 1, back: .35, hood: false, dir, armR: o.armR, armL: o.armL, lean: o.lean });
  // the hair over the head and down both sides to the shoulders (keeps her readable as a child with long hair)
  ctx.fillStyle = HAIR; ctx.beginPath(); ctx.ellipse(h * hx, h * (hy - .012), h * .078, h * .08, 0, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(h * (hx + sd * .07), h * (hy - .03)); ctx.quadraticCurveTo(h * (hx + sd * .095 + wv), h * (hy + .1), h * (hx + sd * .085 + wv * 1.5), h * (hy + .2)); ctx.lineTo(h * (hx + sd * .05 + wv), h * (hy + .19)); ctx.quadraticCurveTo(h * (hx + sd * .06), h * (hy + .08), h * (hx + sd * .045), h * (hy + .01)); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = rgba(HAIRL, .8); ctx.beginPath(); ctx.ellipse(h * (hx + .02 * dir), h * (hy - .06), h * .04, h * .016, -.25 * dir, 0, 7); ctx.fill();
  ctx.restore();
  const m = (p) => p && [x + p[0] * sx, y + p[1]];
  return { R: m(hands.R), L: m(hands.L) };
}
// seatedBack(ctx, x, y, h, t, o): a figure SITTING on the ground SEEN FROM BEHIND (thumbnail A): a yellow raincoat like a cape, the head
//   above it. (x, y) = where it sits; h = height from the ground to the top of the head. o { hair 'short' | 'long', look 0..1 (head tilts up
//   to the sky), turn -1..1 (head turns left / right toward the other), lean (rad), rim (the gold rim from the light, 0..1), a, wind }
export function seatedBack(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  const look = o.look ?? .3, tn = o.turn ?? 0, rim = o.rim ?? .8, lean = o.lean ?? 0, wv = (o.wind ?? 1) * Math.sin(t * 1.1 + x * .013) * .01;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(lean); ctx.scale(h, h);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(0, 0, .42, .05, 0, 0, 7); ctx.fill();
  // the cape: shoulders → wide hem on the ground
  const cape = new Path2D();
  cape.moveTo(-.1, -.7); cape.bezierCurveTo(-.2, -.7, -.27, -.66, -.3, -.56); cape.bezierCurveTo(-.33, -.42, -.34, -.24, -.37, -.12); cape.bezierCurveTo(-.39, -.06, -.41, -.02, -.42, -.005);
  cape.quadraticCurveTo(0, .03, .42, -.005); cape.bezierCurveTo(.41, -.02, .39, -.06, .37, -.12); cape.bezierCurveTo(.34, -.24, .33, -.42, .3, -.56); cape.bezierCurveTo(.27, -.66, .2, -.7, .1, -.7); cape.quadraticCurveTo(0, -.72, -.1, -.7); cape.closePath();
  ctx.fillStyle = lin(ctx, -.4, 0, .4, 0, [[0, mixHex(P.coat, P.shade0, .55)], [.45, P.coat], [.8, mixHex(P.coat, P.core1, .35)], [1, mixHex(P.coat, P.core1, .55)]]); ctx.fill(cape);
  ctx.save(); ctx.clip(cape);
  ctx.fillStyle = rgba(mixHex(P.coat, P.night1, .5), .35); ctx.beginPath(); ctx.moveTo(-.05, -.66); ctx.quadraticCurveTo(-.09, -.3, -.16, .02); ctx.lineTo(-.1, .02); ctx.quadraticCurveTo(-.05, -.3, -.03, -.66); ctx.fill();   // a fold
  ctx.fillStyle = rgba(mixHex(P.coat, P.night1, .5), .25); ctx.beginPath(); ctx.moveTo(.08, -.62); ctx.quadraticCurveTo(.12, -.3, .2, .02); ctx.lineTo(.26, .02); ctx.quadraticCurveTo(.15, -.3, .1, -.62); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -.75, 0, -.5, [[0, rgba(P.core1, .35)], [1, rgba(P.core1, 0)]]); ctx.fillRect(-.5, -.8, 1, .35);
  ctx.restore();
  if (rim > 0) { ctx.save(); ctx.strokeStyle = rgba(P.core1, .55 * rim); ctx.lineWidth = .012; ctx.stroke(cape); ctx.restore(); }
  // the hood lies bunched on the shoulders
  ctx.fillStyle = mixHex(P.coat, P.shade0, .35); ctx.beginPath(); ctx.ellipse(0, -.665, .2, .07, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba(P.core1, .25); ctx.beginPath(); ctx.ellipse(.03, -.69, .14, .03, 0, 0, 7); ctx.fill();
  // head (from behind: hair only), tilted up a little
  const hx = tn * .035, hy = -.83 + look * .012, HAIR = o.hair === 'long' ? '#2e2148' : '#1f1a44';
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(tn * .18);
  ctx.fillStyle = HAIR; ctx.beginPath(); ctx.ellipse(0, 0, .12, .135 - look * .012, 0, 0, 7); ctx.fill();
  if (o.hair === 'long') { ctx.beginPath(); ctx.moveTo(-.12, -.01); ctx.quadraticCurveTo(-.15 + wv, .14, -.15 + wv * 2, .3); ctx.quadraticCurveTo(0, .34, .15 + wv * 2, .3); ctx.quadraticCurveTo(.15 + wv, .14, .12, -.01); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = rgba('#5a5a9a', .55); ctx.beginPath(); ctx.ellipse(.04 - tn * .02, -.045, .04, .07, .2, 0, 7); ctx.fill();   // light on the hair
  if (rim > 0) { ctx.strokeStyle = rgba(P.halo0, .5 * rim); ctx.lineWidth = .012; ctx.beginPath(); ctx.ellipse(0, 0, .12, .135 - look * .012, 0, -2.4, -.7); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
}

// ======================================================================= the town, the sky, the hill (thumbnail A)
const TOWNS = new Map();
function townLayout(seed) {
  if (TOWNS.has(seed)) return TOWNS.get(seed);
  const r = prng(seed), layers = [];
  for (const [li, n, hMin, hMax, wMin, wMax] of [[0, 46, 40, 150, 34, 80], [1, 36, 70, 230, 46, 110], [2, 22, 120, 330, 70, 150]]) {
    const bs = []; let x = -120;
    while (x < W + 120) { const w = lerp(wMin, wMax, r()), h = lerp(hMin, hMax, r() ** 1.4), win = [];
      const cols = Math.max(1, Math.floor(w / (li === 2 ? 26 : 20))), rows = Math.max(1, Math.floor(h / (li === 2 ? 30 : 24)));
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) if (r() < (li === 0 ? .1 : .22)) win.push([(i + .5) / cols, (j + .6) / (rows + .4), r(), r()]);
      bs.push({ x, w, h, win, roof: r() < .18 ? 1 : r() < .1 ? 2 : 0, tone: r() }); x += w + lerp(-4, 14, r()); }
    layers.push(bs);
  }
  TOWNS.set(seed, layers); return layers;
}
// town(ctx, t, o): the skyline of 2050 at night (or dawn): three layers of flat blocks with warm windows, a river line of lights with its
//   reflection. o { y (the river line, 640), seed, lit 0..1 (share of windows on), dim 0..1 (the town dims its lights: windows go out in a
//   seeded order), dawn 0..1 (the blocks lift from night blue toward morning), river (true), scale (1), a, x0, x1 (horizontal extent) }
export function town(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const ry = o.y ?? 640, L = townLayout(o.seed ?? 11), lit = (o.lit ?? 1) * (1 - clamp(o.dim ?? 0)), dawn = clamp(o.dawn ?? 0), s = o.scale ?? 1;
  ctx.save(); ctx.globalAlpha *= a;
  const tone = [[mixHex('#1d3172', '#4a5fa8', dawn), mixHex('#243a84', '#5a6db4', dawn)], [mixHex('#16275f', '#3a4c92', dawn), mixHex('#1d3170', '#45579c', dawn)], [mixHex('#0f1c4c', '#2c3a7a', dawn), mixHex('#15245a', '#34448a', dawn)]];
  L.forEach((bs, li) => {
    const base = li === 0 ? ry - 6 : li === 1 ? ry + 60 * s : ry + 170 * s, sc = (li === 0 ? .7 : li === 1 ? .92 : 1.15) * s;
    for (const b of bs) {
      const bx = b.x, bw = b.w * (li === 2 ? 1.1 : 1), vx = (bx + bw / 2 - (o.valley ?? 960)) / 480, bh = b.h * sc * (li === 0 ? 1 : 1 - (o.valleyD ?? .62) * Math.exp(-vx * vx));
      ctx.fillStyle = mixHex(tone[li][0], tone[li][1], b.tone); ctx.fillRect(bx, base - bh, bw, bh + 400);
      if (b.roof === 1) { ctx.beginPath(); ctx.moveTo(bx + bw * .4, base - bh); ctx.lineTo(bx + bw * .5, base - bh - 26 * sc); ctx.lineTo(bx + bw * .6, base - bh); ctx.fill(); }
      if (b.roof === 2) ctx.fillRect(bx + bw * .45, base - bh - 40 * sc, 3, 40 * sc);
      ctx.fillStyle = rgba(mixHex('#2a3f8a', '#6d80c4', dawn), .35); ctx.fillRect(bx, base - bh, 2, bh);   // a lit edge
      if (lit > 0) for (const [wx, wy, on, fl] of b.win) {
        const k = clamp((lit - on) * 8); if (k <= 0) continue; const ww = (li === 2 ? 9 : 6) * sc, wh = (li === 2 ? 14 : 9) * sc;
        ctx.fillStyle = rgba(mixHex('#ffc46a', '#ffe9a8', fl), (.55 + .45 * fl) * k * (li === 0 ? .6 : 1)); ctx.fillRect(bx + wx * bw - ww / 2, base - bh + wy * bh, ww, wh);
      }
    }
    if (li === 0 && o.river !== false) {   // the river: a dark band, a line of lights and their reflections
      ctx.fillStyle = mixHex('#0c1a4a', '#2a3c7c', dawn); ctx.fillRect(-200, ry, W + 400, 60 * s);
      const n = 34; for (let i = 0; i < n; i++) { const xx = (o.x0 ?? 300) + ((o.x1 ?? 1700) - (o.x0 ?? 300)) * i / (n - 1), k = clamp((lit + .2 - (i % 7) / 9) * 6);
        if (k <= 0) continue; halo(ctx, xx, ry + 4, 12 * s, .5 * k, '#ffcf7a', '#fff3c8');
        ctx.fillStyle = rgba('#ffd98a', .35 * k); ctx.fillRect(xx - 1.5, ry + 10, 3, (18 + 10 * Math.sin(t * 1.7 + i)) * s); }
    }
  });
  ctx.restore();
}
// sky(ctx, t, o): the night sky. o { stars 0..1 (how much of the full sky is visible: 0.4 = the dimmed sky of today, 1 = "the stars are
//   back"), milky 0..1 (the Milky Way band), dawn 0..1 (morning at the horizon), hor (horizon y, 640), seed, glow 0..1 (the town's glow on
//   the horizon: light pollution) }
export function sky(ctx, t, o = {}) {
  const dawn = clamp(o.dawn ?? 0), hor = o.hor ?? 640;
  ctx.fillStyle = lin(ctx, 0, 0, 0, hor, [[0, mixHex('#060a24', '#2a4f9e', dawn * .8)], [.6, mixHex('#0c1850', '#6d7fc0', dawn)], [1, mixHex('#1a3486', '#f0c27a', dawn)]]); ctx.fillRect(-W, -H, W * 3, hor + H);
  ctx.fillStyle = mixHex('#1a3486', '#f0c27a', dawn); ctx.fillRect(-W, hor - 1, W * 3, H);
  const gl = clamp(o.glow ?? .3); if (gl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, hor - 360, 0, hor, [[0, rgba('#5a72c8', 0)], [1, rgba('#7f8fd0', .35 * gl)]]); ctx.fillRect(-W, hor - 360, W * 3, 362); ctx.restore(); }
  const sv = clamp(o.stars ?? .5) * (1 - dawn);
  if (sv > 0) { stars(ctx, o.seed ?? 21, 160, t, [0, 0, W, hor * .92], .85 * Math.min(1, sv * 2.2)); if (sv > .45) stars(ctx, (o.seed ?? 21) + 7, 420, t, [0, 0, W, hor * .95], clamp((sv - .45) * 1.8) * .75); }
  const mw = clamp(o.milky ?? 0) * (1 - dawn);
  if (mw > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(W * .62, hor * .45); ctx.rotate(-.52); ctx.scale(1, .16);
    ctx.fillStyle = rad(ctx, 0, 0, 1300, [[0, rgba('#cfd8ff', .2 * mw)], [.45, rgba('#8fa2e8', .09 * mw)], [1, rgba('#5a6fc8', 0)]]); ctx.beginPath(); ctx.arc(0, 0, 1300, 0, 7); ctx.fill(); ctx.restore();
    dust(ctx, 77, 260, W * .62, hor * .45, 900, 140, t, .55 * mw, '#e8ecff', -.52);
  }
}
// hillPath(): the hill of thumbnail A (top left, falling to the right). Returns a Path2D in design space; o { x0, y0, x1, y1 } knobs
export function hillPath(o = {}) {
  const p = new Path2D(), y0 = o.y0 ?? 765, x1 = o.x1 ?? 1450;
  p.moveTo(-200, y0 + 10); p.bezierCurveTo(200, y0 - 30, 520, y0 + 10, 760, y0 + 120); p.bezierCurveTo(980, y0 + 230, 1200, y0 + 380, x1, H + 120); p.lineTo(-200, H + 120); p.closePath(); return p;
}
// hill(ctx, t, o): the dark hill with grass tufts rimmed in gold. o { y0 (640), x1, rim 0..1 (gold light on the crest), a }
export function hill(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const p = hillPath(o), rim = o.rim ?? .8, y0 = o.y0 ?? 765;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, 0, y0 - 40, 0, H, [[0, '#0e1638'], [.4, '#0a1030'], [1, '#060a22']]); ctx.fill(p);
  ctx.strokeStyle = rgba(P.halo0, .35 * rim); ctx.lineWidth = 2.2; ctx.stroke(p);
  const r = prng(5); ctx.strokeStyle = rgba(P.halo0, .55 * rim); ctx.lineWidth = 1.6;
  for (let i = 0; i < 70; i++) {   // grass tufts along the crest
    const u = r(), x = lerp(-100, (o.x1 ?? 1450) - 80, u), yy = crestY(x, o), hh = 8 + r() * 14, sw = Math.sin(t * 1.4 + i) * 2;
    ctx.beginPath(); ctx.moveTo(x, yy + 2); ctx.quadraticCurveTo(x + 2, yy - hh * .5, x + 4 + sw, yy - hh); ctx.stroke();
  }
  ctx.restore();
}
// crestY(x): y of the hill's crest at x (same curve as hillPath, sampled)
export function crestY(x, o = {}) {
  const y0 = o.y0 ?? 765, x1 = o.x1 ?? 1450, seg = [[-200, y0 + 10, 200, y0 - 30, 520, y0 + 10, 760, y0 + 120], [760, y0 + 120, 980, y0 + 230, 1200, y0 + 380, x1, H + 120]];
  for (const [ax, ay, bx, by, cx, cy, dx, dy] of seg) if (x <= dx) { let lo = 0, hi = 1; for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2, xx = (1 - m) ** 3 * ax + 3 * (1 - m) ** 2 * m * bx + 3 * (1 - m) * m * m * cx + m ** 3 * dx; if (xx < x) lo = m; else hi = m; } const m = (lo + hi) / 2; return (1 - m) ** 3 * ay + 3 * (1 - m) ** 2 * m * by + 3 * (1 - m) * m * m * cy + m ** 3 * dy; }
  return H + 120;
}
// hillScene(ctx, t, o): THUMBNAIL A as a live scene. o { cam (view(): sky d .15, town d .45, hill d 1), stars 0..1, milky 0..1, dim 0..1
//   (the town dims), lit, bubble 0..1 (the golden "?" in the sky), bubbleXY [1190, 430], bubbleR (190), bubbleO (extra bubble() options),
//   pair 0..1, pairO { look, turnGrand, turnGirl, lean }, hor (640), glow }. Returns { pair: [[x, y, h], [x, y, h]], bubble }
export const HILL = { you: [330, 796, 182], girl: [468, 808, 166] };
export function hillScene(ctx, t, o = {}) {
  const c = o.cam || {}, res = {};
  view(ctx, c, .12, () => sky(ctx, t, { stars: o.stars ?? .55, milky: o.milky ?? 0, hor: o.hor ?? 760, glow: o.glow ?? (.35 * (1 - clamp(o.dim ?? 0))) }));
  view(ctx, c, .45, () => town(ctx, t, { y: o.hor ?? 760, lit: o.lit ?? 1, dim: o.dim ?? 0, seed: 11, valley: 1150 }));
  const bu = o.bubble ?? 1;
  if (bu > 0) view(ctx, c, .3, () => { const [bx, by] = o.bubbleXY || [1190, 430]; res.bubble = bubble(ctx, bx, by, o.bubbleR ?? 190, t, { u: bu, ...(o.bubbleO || {}) }); });
  view(ctx, c, 1, () => {
    hill(ctx, t, { rim: .5 + .5 * clamp(bu) });
    const pa = o.pair ?? 1, po = o.pairO || {};
    if (pa > 0) {
      seatedBack(ctx, HILL.you[0], HILL.you[1], HILL.you[2], t, { hair: 'short', look: po.look ?? .4, turn: po.turnGrand ?? .15, a: pa, rim: .6 + .4 * clamp(bu) });
      seatedBack(ctx, HILL.girl[0], HILL.girl[1], HILL.girl[2], t, { hair: 'long', look: po.lookGirl ?? po.look ?? .5, turn: po.turnGirl ?? -.1, a: pa, rim: .6 + .4 * clamp(bu), lean: po.lean ?? 0 });
    }
    res.pair = [HILL.you, HILL.girl];
  });
  return res;
}

// ======================================================================= THE SUNDAY TABLE (H.06-H.27, 14.01-14.04)
// sundayTable(ctx, t, o): breakfast on a Sunday morning in 2050. Back wall with a big window (the open day outside: sun, hills, a path),
//   sun beams across the room, a shelf on the right wall with the family A.I. (cyan disc on a stand), a long table with a light cloth;
//   behind it (left → right) YOU (grandparent, yellow coat, hood down), YOUR GRANDDAUGHTER (yellow coat, long hair), two indigo adults;
//   bread, a teapot, cups, a jug of flowers, the girl's bowl and spoon.
//   o { cam (view: wall d .7, people d .95, table d 1, foreground d 1.3), light 0..1 (morning sun), evening 0..1 (the day runs into
//     evening: window to dusk, room bluer, the pendant lamp on), dim 0..1 (everything darkens except what the caller draws on top),
//     spoon 0..1 (0 = eating, 1 = the spoon is down on the table), girlTurn (-1 = toward you … 1 = toward the shelf; default -.8),
//     youTurn 0..1 (you half-turn toward her), youDim 0..1 (you fade back), youArms 'rest' | 'open' (both hands forward to receive) |
//     { armR, armL }, ai { look, turn, listen, think, r } (familyAI options), aiA (1), clear 0..1 (the breakfast is cleared away),
//     adults 0..1 (alpha), breath 0..1 (a breath line from you that stops short: H.10) }
//   returns { you: [x, yHead], youHands { R, L }, girl: [x, yHead], girlHands, bowl: [x, y], spoon: [x, y], ai: [x, y, r], window: [x, y, w, h],
//     between: [x, y] (the air between you two, above the table) }  (all at cam rest; use viewPt(o.cam, d, …) for moving cameras)
export const ST = { top: 648, front: 690, x0: 300, x1: 1640, you: [500, 886, 500], girl: [790, 805, 330], a1: [1100, 870, 470], a2: [1340, 876, 480], ai: [1500, 362, 34], win: [230, 110, 560, 440], bowl: [748, 668], jug: [975, 664] };
export function sundayTable(ctx, t, o = {}) {
  const c = o.cam || {}, li = clamp(o.light ?? 1), ev = clamp(o.evening ?? 0), res = {}, sun = li * (1 - ev);
  // --- the wall and the window
  view(ctx, c, .7, () => {
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, mixHex(MORN.wall0, '#0b1440', ev)], [.7, mixHex(MORN.wall1, '#101b4e', ev)], [1, MORN.floor]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    const [wx, wy, ww, wh] = ST.win;
    ctx.fillStyle = rad(ctx, wx + ww * .5, wy + wh * .6, 900, [[0, rgba(MORN.wallLit, .9 * sun)], [1, rgba(MORN.wallLit, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    // outside: sky → horizon, sun, hills, a path; at evening a dusk with the first stars
    ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
    ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, mixHex('#6a8fdc', '#14235e', ev)], [.62, mixHex('#f3d79a', '#4a3f7a', ev)], [1, mixHex('#f6c46e', '#6a4a6e', ev)]]); ctx.fillRect(wx, wy, ww, wh);
    if (ev > .3) stars(ctx, 61, 30, t, [wx, wy, ww, wh * .5], (ev - .3) * 1.4);
    halo(ctx, wx + ww * .38, wy + wh * .62 + ev * 120, 220, .9 * (1 - ev * .7), mixHex('#ffd27a', '#ff9f5a', ev * .6), '#fffbe6');
    ctx.fillStyle = mixHex('#7d8fd0', '#2a2c66', ev); ctx.beginPath(); ctx.moveTo(wx, wy + wh * .72); ctx.bezierCurveTo(wx + ww * .3, wy + wh * .6, wx + ww * .6, wy + wh * .78, wx + ww, wy + wh * .66); ctx.lineTo(wx + ww, wy + wh); ctx.lineTo(wx, wy + wh); ctx.fill();
    ctx.fillStyle = mixHex('#5b6fbe', '#1e2458', ev); ctx.beginPath(); ctx.moveTo(wx, wy + wh * .86); ctx.bezierCurveTo(wx + ww * .4, wy + wh * .76, wx + ww * .7, wy + wh * .9, wx + ww, wy + wh * .8); ctx.lineTo(wx + ww, wy + wh); ctx.lineTo(wx, wy + wh); ctx.fill();
    ctx.strokeStyle = rgba(mixHex('#ffe3a0', '#8a7aa8', ev), .7); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(wx + ww * .55, wy + wh); ctx.quadraticCurveTo(wx + ww * .5, wy + wh * .88, wx + ww * .62, wy + wh * .8); ctx.stroke();   // the path
    ctx.restore();
    ctx.strokeStyle = mixHex('#0d1640', '#070b26', ev); ctx.lineWidth = 16; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh * .42); ctx.lineTo(wx + ww, wy + wh * .42); ctx.stroke();
    ctx.fillStyle = '#0d1640'; ctx.fillRect(wx - 26, wy + wh, ww + 52, 14);
    res.window = [wx, wy, ww, wh];
    // a small framed drawing on the wall (hills), the shelf with books, a plant and the family A.I.
    ctx.fillStyle = '#0d1640'; ctx.fillRect(980, 170, 190, 140); ctx.fillStyle = mixHex('#33508f', '#1a2558', ev); ctx.fillRect(990, 180, 170, 120);
    ctx.fillStyle = mixHex('#c9a45a', '#5a4a6a', ev); ctx.beginPath(); ctx.moveTo(990, 280); ctx.quadraticCurveTo(1050, 220, 1100, 262); ctx.quadraticCurveTo(1130, 240, 1160, 266); ctx.lineTo(1160, 300); ctx.lineTo(990, 300); ctx.fill();
    ctx.fillStyle = '#0e1846'; ctx.fillRect(1380, 420, 330, 14); ctx.fillStyle = rgba(MORN.beam, .2 * sun); ctx.fillRect(1380, 420, 330, 2);
    const books = [[1600, 60, '#3a4f9a'], [1622, 70, '#8a6a3a'], [1646, 54, '#2f3f7f'], [1666, 64, '#5a4a8a']]; for (const [bx, bh, bc] of books) { ctx.fillStyle = mixHex(bc, '#101a48', ev * .6); ctx.fillRect(bx, 420 - bh, 18, bh); }
    ctx.fillStyle = '#16245c'; ctx.fillRect(1408, 384, 40, 36); ctx.fillStyle = mixHex('#3f6a6a', '#1f3040', ev); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(1428 + (i - 2) * 9, 372 - Math.abs(i - 2) * -4, 7, 18, (i - 2) * .35 + Math.sin(t * .8 + i) * .04, 0, 7); ctx.fill(); }
    const ao = o.ai || {}, ar = ao.r ?? ST.ai[2];
    res.ai = familyAI(ctx, ST.ai[0], ST.ai[1], ar, t, { a: o.aiA ?? 1, ...ao });
    // the pendant lamp (evening)
    ctx.strokeStyle = '#0a1238'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(960, -50); ctx.lineTo(960, 250); ctx.stroke();
    ctx.fillStyle = '#121c4e'; ctx.beginPath(); ctx.moveTo(910, 290); ctx.lineTo(1010, 290); ctx.lineTo(985, 248); ctx.lineTo(935, 248); ctx.closePath(); ctx.fill();
    if (ev > 0) { halo(ctx, 960, 300, 520, .55 * ev, '#ffcf7a', '#fff1c8'); }
    // sun beams across the room
    if (sun > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [dx, wd, al] of [[0, 170, .1], [230, 120, .07], [410, 90, .05]]) { ctx.fillStyle = lin(ctx, wx, wy, wx + 900, wy + 700, [[0, rgba(MORN.beam, al * sun * (1 + .15 * Math.sin(t * .4 + dx)))], [1, rgba(MORN.beam, 0)]]); ctx.beginPath(); ctx.moveTo(wx + 120 + dx, wy + 40); ctx.lineTo(wx + 120 + dx + wd, wy + 40); ctx.lineTo(wx + 980 + dx + wd * 1.6, ST.top + 30); ctx.lineTo(wx + 980 + dx, ST.top + 30); ctx.closePath(); ctx.fill(); } ctx.restore(); }
  });
  // --- the people behind the table
  view(ctx, c, .95, () => {
    const ad = o.adults ?? 1;
    if (ad > 0) { ctx.save(); ctx.globalAlpha *= ad;
      person(ctx, ST.a1[0], ST.a1[1], ST.a1[2], { dir: -1, long: true, look: .05 + .03 * Math.sin(t * .5), light: -1, back: .3, armR: [.5, 1.6], armL: [-.3, .4] });
      person(ctx, ST.a2[0], ST.a2[1], ST.a2[2], { dir: -1, look: .02, light: -1, back: .3, armR: [.7, 1.9], armL: [-.4, .3] });
      ctx.restore(); }
    // you
    const yd = clamp(o.youDim ?? 0), yt = clamp(o.youTurn ?? 0), arms = o.youArms || 'rest';
    const ya = arms === 'open' ? { armR: [1.25, 2.05], armL: [1.05, 1.95] } : arms === 'rest' ? { armR: [lerp(.45, .75, yt), lerp(1.2, 1.6, yt)], armL: [-.1, .5] } : arms;
    ctx.save(); if (yd > 0) ctx.filter = `brightness(${(1 - .45 * yd).toFixed(3)}) saturate(${(1 - .35 * yd).toFixed(3)})`;   // dim, never see-through
    res.youHands = you101(ctx, ST.you[0], ST.you[1], ST.you[2], { dir: 1, look: lerp(.05, .2, yt) + .02 * Math.sin(t * .6), lean: lerp(0, .05, yt), light: 1, back: .45, ...ya });
    ctx.restore();
    res.you = [ST.you[0], ST.you[1] - ST.you[2] * .885];
    // your granddaughter: eats (spoon in her right hand) → puts it down
    const sp = clamp(o.spoon ?? 0), gt = o.girlTurn ?? -.8;
    const armR = [lerp(.75, .45, sp), lerp(2.55, 1.3, sp)];
    res.girlHands = girl(ctx, ST.girl[0], ST.girl[1], ST.girl[2], t, { turn: gt, look: o.girlLook ?? .12, armR, armL: [-.2, .1] });
    res.girl = [ST.girl[0], ST.girl[1] - ST.girl[2] * .885];
  });
  // --- the table, the breakfast
  view(ctx, c, 1, () => {
    const cl = clamp(o.clear ?? 0);
    ctx.fillStyle = mixHex(MORN.cloth, '#5a5a86', .22 + ev * .35); ctx.beginPath(); ctx.moveTo(ST.x0 + 60, ST.top); ctx.lineTo(ST.x1 - 60, ST.top); ctx.lineTo(ST.x1, ST.front); ctx.lineTo(ST.x0, ST.front); ctx.closePath(); ctx.fill();
    ctx.fillStyle = lin(ctx, ST.x0, 0, ST.x1, 0, [[0, rgba(MORN.sun, .38 * sun)], [.5, rgba(MORN.sun, .12 * sun)], [1, rgba(MORN.sun, 0)]]); ctx.fill();
    if (ev > 0) { ctx.fillStyle = rad(ctx, 960, ST.top + 30, 700, [[0, rgba('#ffcf7a', .3 * ev)], [1, rgba('#ffcf7a', 0)]]); ctx.fill(); }
    ctx.fillStyle = lin(ctx, 0, ST.front, 0, ST.front + 70, [[0, mixHex(MORN.clothSh, '#1a2052', .2 + ev * .3)], [1, mixHex(MORN.clothSh, '#141a48', .5 + ev * .3)]]); ctx.fillRect(ST.x0, ST.front, ST.x1 - ST.x0, 70);
    { const fr = prng(77); for (let fx = ST.x0 + 70; fx < ST.x1 - 60; fx += 110 + fr() * 90) { const fw = 18 + fr() * 26; ctx.fillStyle = lin(ctx, fx - fw, 0, fx + fw, 0, [[0, rgba('#0a1236', 0)], [.5, rgba('#0a1236', .16)], [1, rgba('#0a1236', 0)]]); ctx.fillRect(fx - fw, ST.front + 4, fw * 2, 66); } }   // soft cloth folds
    ctx.fillStyle = rgba('#ffffff', .08 + .1 * sun); ctx.fillRect(ST.x0, ST.front, ST.x1 - ST.x0, 3);
    ctx.fillStyle = lin(ctx, 0, ST.front + 70, 0, H, [[0, mixHex('#0a1236', '#060a22', ev)], [1, '#050820']]); ctx.fillRect(ST.x0 + 10, ST.front + 70, ST.x1 - ST.x0 - 20, H);   // the shadow under the table (hides the seated legs)
    ctx.fillStyle = MORN.wood; ctx.fillRect(ST.x0 + 30, ST.front + 70, 26, 260); ctx.fillRect(ST.x1 - 56, ST.front + 70, 26, 260);
    // the girl's bowl + the spoon (in her hand while eating, on the cloth after)
    const sp = clamp(o.spoon ?? 0), [bx, by] = ST.bowl;
    ctx.fillStyle = mixHex('#e9e2cc', '#8890b8', .3); ctx.beginPath(); ctx.ellipse(bx, by, 38, 12, 0, 0, Math.PI); ctx.lineTo(bx - 38, by); ctx.fill(); ctx.fillStyle = mixHex('#f4ecd4', '#a0a8c8', .2); ctx.beginPath(); ctx.ellipse(bx, by, 38, 9, 0, 0, 7); ctx.fill();
    const hand = res.girlHands && res.girlHands.R; const spx = sp < 1 && hand ? lerp(hand[0], bx + 70, sineIO(sp)) : bx + 70, spy = sp < 1 && hand ? lerp(hand[1], by + 18, sineIO(sp)) : by + 18;
    ctx.strokeStyle = '#c9cde0'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(spx - 30, spy + 2); ctx.lineTo(spx + 14, spy - 4); ctx.stroke(); ctx.fillStyle = '#dfe2f0'; ctx.beginPath(); ctx.ellipse(spx + 22, spy - 5, 10, 6, -.15, 0, 7); ctx.fill();
    res.bowl = [bx, by]; res.spoon = [spx, spy];
    if (cl < 1) { ctx.save(); ctx.globalAlpha *= 1 - cl;
      // bread board + loaf, teapot, cups, the jug of flowers
      ctx.fillStyle = '#5a4030'; ctx.beginPath(); ctx.ellipse(1120, 676, 92, 20, 0, 0, 7); ctx.fill(); ctx.fillStyle = mixHex('#d39a52', '#7a5a5a', ev * .4); ctx.beginPath(); ctx.ellipse(1120, 660, 66, 26, 0, Math.PI, 0); ctx.lineTo(1186, 664); ctx.lineTo(1054, 664); ctx.fill();
      ctx.strokeStyle = rgba('#fff1cc', .5); ctx.lineWidth = 2; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(1120 + i * 22 - 8, 646); ctx.lineTo(1120 + i * 22 + 8, 640); ctx.stroke(); }
      ctx.fillStyle = mixHex('#2f4f9a', '#1f2a60', ev * .5); ctx.beginPath(); ctx.ellipse(1290, 640, 40, 34, 0, 0, 7); ctx.fill(); ctx.fillRect(1325, 628, 26, 6); ctx.beginPath(); ctx.ellipse(1290, 606, 14, 6, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba(MORN.beam, .4 * sun); ctx.beginPath(); ctx.ellipse(1278, 628, 12, 16, -.3, 0, 7); ctx.fill();
      for (const [cx, cy] of [[600, 684], [1210, 686], [1450, 682]]) { ctx.fillStyle = '#e8e0c8'; ctx.beginPath(); ctx.moveTo(cx - 18, cy - 26); ctx.lineTo(cx + 18, cy - 26); ctx.lineTo(cx + 14, cy); ctx.lineTo(cx - 14, cy); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#e8e0c8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx + 20, cy - 14, 8, -1.3, 1.3); ctx.stroke(); }
      const [jx, jy] = ST.jug; ctx.fillStyle = '#3d5aa8'; ctx.beginPath(); ctx.moveTo(jx - 20, jy); ctx.lineTo(jx + 20, jy); ctx.lineTo(jx + 28, jy - 54); ctx.lineTo(jx - 28, jy - 54); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#4f7a5a'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { const ang = -1.9 + i * .26 + Math.sin(t * .7 + i) * .02; ctx.beginPath(); ctx.moveTo(jx, jy - 52); ctx.lineTo(jx + Math.cos(ang) * 70, jy - 52 + Math.sin(ang) * 70); ctx.stroke(); }
      for (let i = 0; i < 6; i++) { const ang = -1.9 + i * .26 + Math.sin(t * .7 + i) * .02, fx = jx + Math.cos(ang) * 74, fy = jy - 52 + Math.sin(ang) * 74; ctx.fillStyle = i % 2 ? '#f2b632' : '#ffd27a'; ctx.beginPath(); ctx.arc(fx, fy, 11, 0, 7); ctx.fill(); ctx.fillStyle = '#a8661a'; ctx.beginPath(); ctx.arc(fx, fy, 4, 0, 7); ctx.fill(); }
      ctx.restore(); }
    res.between = [630, 470];
    // H.10: a small breath line from you that stops short
    const brt = clamp(o.breath ?? 0); if (brt > 0 && res.you) { const [hx, hy] = res.you, e = expoOut(clamp(brt * 1.6)), fade = 1 - span(brt, .55, 1); ctx.strokeStyle = rgba(P.cream, .75 * fade); ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx + 50, hy + 22); ctx.quadraticCurveTo(hx + 50 + 40 * e, hy + 10, hx + 50 + 70 * e, hy + 24); ctx.stroke(); }
  });
  // --- foreground: the back of an empty chair, bottom left (depth)
  view(ctx, c, 1.3, () => { ctx.fillStyle = '#070c2a'; ctx.beginPath(); ctx.roundRect(60, 760, 240, 46, 18); ctx.fill(); ctx.fillRect(84, 780, 30, 400); ctx.fillRect(246, 780, 30, 400); ctx.fillRect(150, 800, 22, 400); ctx.fillRect(196, 800, 22, 400); ctx.fillStyle = rgba(MORN.beam, .14 * sun); ctx.fillRect(66, 762, 228, 3); });
  const dm = clamp(o.dim ?? 0); if (dm > 0) { ctx.fillStyle = rgba(P.night0, .62 * dm); ctx.fillRect(-W, -H, W * 3, H * 3); }
  return res;
}

// ======================================================================= THUMBNAIL B: the candle beside the chip (6.01-6.05)
// candleChip(ctx, t, o): night sky with stars, a town silhouette low, the ground; LEFT a tall gold candle (flame tip ≈ SPOT.flame), RIGHT a
//   calm cyan chip standing like a tablet (one central die, a few short traces with end dots; NOT a circuit board, NOT a black slab), a tiny
//   figure in the yellow coat between them looking up. o { cam, flame 0..1 (alpha of the flame / candle light), chip 0..1, figure 0..1,
//   q 0..1 (the golden "?" in the figure's hands), work 0..1 (small work cut-outs slide into the chip), ribbon 0..1 (a warm ribbon of hours
//   from the chip curling round the figure), words [[text, u], …] (along the ribbon), a }. Returns { flame, chip: [x, y, w, h], fig: [x, y] }
export const CC = { candle: [430, 440, 260, 470], chip: [1250, 270, 320, 640], fig: [940, 905, 150] };
export function candleChip(ctx, t, o = {}) {
  const c = o.cam || {}, res = {};
  view(ctx, c, .15, () => sky(ctx, t, { stars: .7, hor: 760, glow: .25 }));
  view(ctx, c, .45, () => town(ctx, t, { y: 790, lit: .8, seed: 23, river: false, scale: .8 }));
  view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, 880, 0, H, [[0, '#0b1236'], [1, '#060a22']]); ctx.fillRect(-W, 880, W * 3, H);
    // light pools on the ground: warm left, cool right, they meet under the figure
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rad(ctx, 560, 900, 760, [[0, rgba(P.halo0, .3 * (o.flame ?? 1))], [1, rgba(P.halo0, 0)]]); ctx.fillRect(-W, 600, W * 3, H);
    ctx.fillStyle = rad(ctx, 1410, 900, 760, [[0, rgba(CYAN.body, .22 * (o.chip ?? 1))], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(-W, 600, W * 3, H); ctx.restore();
    // the candle
    const [cx, cy, cw, chh] = CC.candle, fl = o.flame ?? 1;
    ctx.fillStyle = lin(ctx, cx, 0, cx + cw, 0, [[0, '#f0c070'], [.5, '#ffe9b0'], [1, '#d9a050']]); ctx.beginPath(); ctx.roundRect(cx, cy, cw, chh, [18, 18, 4, 4]); ctx.fill();
    ctx.fillStyle = rgba('#fff6d6', .55 * fl); ctx.beginPath(); ctx.ellipse(cx + cw / 2, cy + 6, cw / 2 - 6, 16, 0, 0, 7); ctx.fill();
    ctx.fillStyle = rgba('#e6a24a', .5); ctx.beginPath(); ctx.moveTo(cx + 40, cy + 4); ctx.quadraticCurveTo(cx + 30, cy + 80, cx + 46, cy + 130); ctx.quadraticCurveTo(cx + 58, cy + 70, cx + 62, cy + 6); ctx.fill();   // a drip
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx + cw / 2, cy + 2); ctx.lineTo(cx + cw / 2, cy - 22); ctx.stroke();
    if (fl > 0) { const fx = cx + cw / 2, fb = cy - 18, fh = 250 * (1 + .03 * Math.sin(t * 2.1)), sw = Math.sin(t * 1.3) * 6 + Math.sin(t * 3.1) * 2;
      halo(ctx, fx, fb - fh * .45, 520, .55 * fl, '#f2b632', '#fff7dc');
      ctx.save(); ctx.globalAlpha *= fl; const fp = new Path2D(); fp.moveTo(fx, fb); fp.bezierCurveTo(fx - 74, fb - 30, fx - 60, fb - fh * .55, fx + sw, fb - fh); fp.bezierCurveTo(fx + 60, fb - fh * .55, fx + 74, fb - 30, fx, fb); fp.closePath();
      ctx.fillStyle = rad(ctx, fx, fb - fh * .3, fh * .75, [[0, '#ffffff'], [.25, '#fff4c8'], [.6, '#ffd36a'], [1, '#f2a632']]); ctx.fill(fp);
      ctx.fillStyle = rgba('#ffffff', .8); ctx.beginPath(); ctx.ellipse(fx + sw * .3, fb - fh * .28, 18, 52, 0, 0, 7); ctx.fill(); ctx.restore();
      res.flame = [fx, fb - fh * .45]; }
    // the chip: a standing tablet, one die, a few traces
    const [kx, ky, kw, kh] = CC.chip, ch = o.chip ?? 1, pul = .5 + .5 * Math.sin(t * .9);
    if (ch > 0) { ctx.save(); ctx.globalAlpha *= ch;
      halo(ctx, kx + kw / 2, ky + kh * .45, 620, .32, CYAN.body, CYAN.core);
      ctx.fillStyle = '#0d2a6a'; ctx.beginPath(); ctx.moveTo(kx + kw, ky + 10); ctx.lineTo(kx + kw + 36, ky - 10); ctx.lineTo(kx + kw + 36, ky + kh - 20); ctx.lineTo(kx + kw, ky + kh); ctx.closePath(); ctx.fill();   // its side
      ctx.fillStyle = lin(ctx, kx, ky, kx + kw, ky + kh, [[0, '#2a7ad6'], [.5, '#1d5cc0'], [1, '#1a4aa8']]); ctx.beginPath(); ctx.roundRect(kx, ky, kw, kh, 10); ctx.fill();
      ctx.strokeStyle = rgba(CYAN.core, .7); ctx.lineWidth = 3; ctx.stroke();
      const dx = kx + kw / 2, dy = ky + kh * .45, ds = 96, r = prng(9);
      ctx.strokeStyle = rgba(CYAN.core, .55 + .2 * pul); ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.fillStyle = rgba(CYAN.core, .8);
      for (let i = 0; i < 10; i++) { const side = i % 4, k = Math.floor(i / 4), off = (k - .5) * 34 + (r() - .5) * 10, L1 = 40 + r() * 50, L2 = 30 + r() * 40, tw = r() < .5 ? -1 : 1;
        let p0, p1, p2; if (side === 0) { p0 = [dx + off, dy - ds / 2]; p1 = [p0[0], p0[1] - L1]; p2 = [p1[0] + tw * L2 * .6, p1[1] - L2]; } else if (side === 1) { p0 = [dx + ds / 2, dy + off]; p1 = [p0[0] + L1 * .7, p0[1]]; p2 = [p1[0] + L2 * .4, p1[1] + tw * L2]; } else if (side === 2) { p0 = [dx + off, dy + ds / 2]; p1 = [p0[0], p0[1] + L1]; p2 = [p1[0] + tw * L2 * .6, p1[1] + L2]; } else { p0 = [dx - ds / 2, dy + off]; p1 = [p0[0] - L1 * .7, p0[1]]; p2 = [p1[0] - L2 * .4, p1[1] + tw * L2]; }
        ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(...p1); ctx.lineTo(...p2); ctx.stroke(); ctx.beginPath(); ctx.arc(p2[0], p2[1], 5, 0, 7); ctx.fill(); }
      ctx.fillStyle = lin(ctx, dx - ds / 2, dy - ds / 2, dx + ds / 2, dy + ds / 2, [[0, '#e8fbff'], [1, '#9fe6ff']]); ctx.beginPath(); ctx.roundRect(dx - ds / 2, dy - ds / 2, ds, ds, 8); ctx.fill();
      halo(ctx, dx, dy, 160, .35 + .15 * pul, CYAN.body, CYAN.core);
      ctx.restore(); res.chip = [kx, ky, kw, kh]; res.die = [dx, dy]; }
    // work cut-outs slide into the chip (6.02)
    const wk = clamp(o.work ?? 0); if (wk > 0) { const r = prng(4); for (let i = 0; i < 6; i++) { const u0 = clamp(wk * 1.6 - i * .12), sx = 760 + r() * 300, sy = 520 + r() * 260; if (u0 <= 0 || u0 >= 1) continue; const e = sineIO(u0), x = lerp(sx, kx + kw / 2, e), y = lerp(sy, ky + kh * .45, e), s = 1 - e * .7;
      ctx.save(); ctx.globalAlpha *= 1 - span(u0, .8, 1); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = rgba(P.cream, .85); const kind = i % 3; if (kind === 0) { ctx.fillRect(-26, -18, 52, 36); ctx.fillStyle = rgba(P.ind1, .8); ctx.fillRect(-26, -4, 52, 4); } else if (kind === 1) { ctx.fillRect(-18, -26, 36, 52); ctx.fillStyle = rgba(P.ind1, .7); for (let j = 0; j < 4; j++) ctx.fillRect(-12, -16 + j * 10, 24, 3); } else { ctx.save(); ctx.rotate(.7); ctx.fillRect(-6, -30, 12, 50); ctx.beginPath(); ctx.arc(0, -30, 14, 0, 7); ctx.fill(); ctx.restore(); } ctx.restore(); } }
    // the ribbon of hours: from the chip, curling round the figure
    const rb = clamp(o.ribbon ?? 0), [fx0, fy0, fh0] = CC.fig;
    const ribbonPt = (p) => { const x = lerp(kx - 10, fx0 - 220, p), y = fy0 - fh0 * .6 - 180 * Math.sin(Math.PI * p) + 60 * p; return [x, y]; };
    if (rb > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; const n = 60, m = Math.floor(n * sineIO(rb));
      for (const [lw, al] of [[30, .12], [12, .35], [4, .9]]) { ctx.strokeStyle = rgba(GOLD.lit, al); ctx.lineWidth = lw; ctx.beginPath(); for (let i = 0; i <= m; i++) { const [x, y] = ribbonPt(i / n); i ? ctx.lineTo(x, y + Math.sin(t * 1.2 + i * .3) * 4) : ctx.moveTo(x, y); } ctx.stroke(); }
      ctx.restore(); }
    (o.words || []).forEach(([s, u], i) => { const p = .18 + i * .3, [x, y] = ribbonPt(p); caps(ctx, s, x, y - 34, u, { size: 30, col: P.cream, align: 'center', spacing: .14 }); });
    // the figure (tiny, yellow coat, hood up like thumbnail B), looking up; the golden "?" in its hands
    const fa = o.figure ?? 1; if (fa > 0) { ctx.save(); ctx.globalAlpha *= fa; const q = clamp(o.q ?? 0);
      const hands = du(ctx, fx0, fy0, fh0, { pose: 'stand', dir: 1, look: .55, light: -1, back: .6, armR: q > 0 ? [lerp(.2, 1.5, q), lerp(.1, 2.4, q)] : undefined, armL: q > 0 ? [lerp(-.2, 1.3, q), lerp(-.1, 2.3, q)] : undefined });
      ctx.restore(); res.hands = hands;
      if (q > 0) res.q = bubble(ctx, fx0 + 30, fy0 - fh0 * 1.02, 34, t, { u: q, tail: 2.0, glow: .8 }); }
    res.fig = [fx0, fy0 - fh0];
  });
  return res;
}

// ======================================================================= A LIBRARY, NOT AN ORACLE (5.13-5.15)
// library(ctx, t, o): warm shelves of books, a reading table, a round warm pendant lamp at o.lamp (default SPOT.flame: the iris into the
//   candle of 6.01). o { x0, x1 (shelf extent, 160..1760), y0, y1 (220..760), lamp [x, y], lampA 1, reader 0..1 (a small indigo reader at
//   the table), point 0..1 (the disc points INTO the books: a small cyan disc with a beam to one shelf), a, seed }
export function library(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return {}; const x0 = o.x0 ?? 160, x1 = o.x1 ?? 1760, y0 = o.y0 ?? 200, y1 = o.y1 ?? 780, [lx, ly] = o.lamp || SPOT.flame, la = o.lampA ?? 1, r = prng(o.seed ?? 17);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#0c1440'; ctx.fillRect(x0 - 30, y0 - 30, x1 - x0 + 60, y1 - y0 + 60);
  const rows = 4, rh = (y1 - y0) / rows, cols = ['#2f4f9a', '#3e5fae', '#24407f', '#8a6a3a', '#a8823e', '#5a4a8a', '#e2b862', '#1e3370', '#c9a45a'];
  for (let j = 0; j < rows; j++) { const yb = y0 + (j + 1) * rh - 10; let x = x0 + 6;
    while (x < x1 - 30) { const bw = 14 + r() * 20, bh = rh * (.55 + r() * .35), lean = r() < .07 ? .12 : 0, col = cols[Math.floor(r() * cols.length)];
      ctx.save(); ctx.translate(x, yb); ctx.rotate(lean); ctx.fillStyle = col; ctx.fillRect(0, -bh, bw, bh); ctx.fillStyle = rgba('#fff1cc', .18); ctx.fillRect(2, -bh + 8, bw - 4, 3); ctx.restore(); x += bw + 2 + (r() < .08 ? 30 : 0); }
    ctx.fillStyle = '#1a1438'; ctx.fillRect(x0 - 20, yb, x1 - x0 + 40, 12); }
  // the warm light from the lamp over the shelves
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, lx, ly + 80, 900, [[0, rgba('#ffcf7a', .32 * la)], [.5, rgba('#ffb35c', .1 * la)], [1, rgba('#ffb35c', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
  // the pendant lamp (a round warm globe)
  ctx.strokeStyle = '#0a1030'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, -40); ctx.lineTo(lx, ly - 34); ctx.stroke();
  halo(ctx, lx, ly, 260, .75 * la, '#f2b632', '#fff7dc'); ctx.fillStyle = rad(ctx, lx - 8, ly - 10, 40, [[0, '#ffffff'], [.5, '#ffe7a8'], [1, '#f2b632']]); ctx.beginPath(); ctx.arc(lx, ly, 34, 0, 7); ctx.fill();
  // the reading table
  ctx.fillStyle = '#20183e'; ctx.fillRect(lx - 300, y1 + 10, 600, 26); ctx.fillRect(lx - 280, y1 + 36, 16, 120); ctx.fillRect(lx + 264, y1 + 36, 16, 120);
  ctx.fillStyle = '#efe6cf'; ctx.beginPath(); ctx.moveTo(lx - 80, y1 + 10); ctx.lineTo(lx, y1 + 2); ctx.lineTo(lx + 80, y1 + 10); ctx.lineTo(lx, y1 + 14); ctx.closePath(); ctx.fill();   // an open book
  if ((o.reader ?? 0) > 0) { ctx.save(); ctx.globalAlpha *= o.reader; person(ctx, lx - 190, y1 + 150, 300, { dir: 1, look: -.2, light: 1, back: .4, armR: [1.1, 1.7] }); ctx.restore(); }
  const pt = clamp(o.point ?? 0); if (pt > 0) { const mx = x1 - 210, my = y0 + rh * 1.5, tx = x0 + (x1 - x0) * .62, ty = y0 + rh * 2.6; machine(ctx, mx, my, 30, t, { a: pt }); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const e = expoOut(pt); ctx.strokeStyle = rgba(CYAN.body, .7 * pt); ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(mx - 34, my + 10); ctx.lineTo(lerp(mx - 34, tx, e), lerp(my + 10, ty, e)); ctx.stroke(); ctx.setLineDash([]); halo(ctx, lerp(mx - 34, tx, e), lerp(my + 10, ty, e), 60, .5 * pt, CYAN.body, CYAN.core); ctx.restore(); }
  ctx.restore(); return { lamp: [lx, ly] };
}
// oracle(ctx, x, y, h, t, o): THE ORACLE: a tall stone pedestal (x, y = foot) with the cyan disc on top and ONE cold beam that stamps an
//   answer onto the floor. Nobody bows. o { a, beam 0..1, struck 0..1 (a thin cream line strikes it through), answer ('THE ANSWER.') }
export function oracle(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const w = h * .16;
  ctx.fillStyle = lin(ctx, x - w, 0, x + w, 0, [[0, '#1c2a5a'], [.5, '#33468a'], [1, '#141f4a']]); ctx.beginPath(); ctx.moveTo(x - w * .7, y - h * .78); ctx.lineTo(x + w * .7, y - h * .78); ctx.lineTo(x + w, y); ctx.lineTo(x - w, y); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - w * 1.05, y - h * .82, w * 2.1, h * .05); ctx.fillRect(x - w * 1.25, y - 14, w * 2.5, 14);
  machine(ctx, x, y - h * .92, h * .1, t, { think: .5 });
  const bm = clamp(o.beam ?? 0); if (bm > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y - h * .9, 0, y + 40, [[0, rgba(CYAN.core, .45 * bm)], [1, rgba(CYAN.body, .08 * bm)]]); ctx.beginPath(); ctx.moveTo(x - 10, y - h * .9); ctx.lineTo(x + 10, y - h * .9); ctx.lineTo(x + h * .34, y + 30); ctx.lineTo(x + h * .14, y + 30); ctx.closePath(); ctx.fill(); ctx.restore();
    if (o.answer) caps(ctx, o.answer, x + h * .24, y + 22, bm, { size: 22, col: CYAN.core, align: 'center' }); }
  const st = clamp(o.struck ?? 0); if (st > 0) { ctx.strokeStyle = rgba(P.cream, .9); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - h * .35, y - h * .95); ctx.lineTo(lerp(x - h * .35, x + h * .35, expoOut(st)), lerp(y - h * .95, y - h * .05, expoOut(st))); ctx.stroke(); }
  ctx.restore();
}

// ======================================================================= THE FOUR LANTERNS (6.10 ff.: the four things to protect)
// lantern(ctx, x, y, h, t, o): a lantern on a slim post standing on the ground line y. o { col (chapter colour), lit 0..1, weight 0..1 (a small
//   counterweight lowers on a thread under its arm: the price), a, label (caps under the ground line? no: above the lantern) }
export function lantern(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const col = o.col || GOLD.lit, lit = clamp(o.lit ?? 1), hy = y - h;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#1a2456'; ctx.fillRect(x - 4, hy + h * .18, 8, h * .82); ctx.fillRect(x - 22, y - 6, 44, 6);
  ctx.fillRect(x, hy + h * .2, h * .2, 5);   // the arm for the weight
  if (lit > 0) halo(ctx, x, hy + h * .06, h * .9, .55 * lit, col, '#ffffff');
  ctx.fillStyle = mixHex('#1a2456', col, .25 + .55 * lit); ctx.beginPath(); ctx.roundRect(x - h * .07, hy - h * .04, h * .14, h * .2, 6); ctx.fill();
  ctx.fillStyle = mixHex('#121a46', col, .9 * lit); ctx.beginPath(); ctx.roundRect(x - h * .05, hy - h * .02, h * .1, h * .16, 4); ctx.fill();
  ctx.fillStyle = '#1a2456'; ctx.beginPath(); ctx.moveTo(x - h * .1, hy - h * .04); ctx.lineTo(x + h * .1, hy - h * .04); ctx.lineTo(x, hy - h * .13); ctx.closePath(); ctx.fill();
  const wg = clamp(o.weight ?? 0); if (wg > 0) { const wx = x + h * .18, wl = h * .32 * expoOut(wg), sw = Math.sin(t * 1.3 + x) * .04 * wg;
    ctx.save(); ctx.translate(wx, hy + h * .22); ctx.rotate(sw); ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, wl); ctx.stroke();
    ctx.fillStyle = mixHex('#8a93b8', col, .25); ctx.beginPath(); ctx.moveTo(-h * .05, wl + h * .09); ctx.lineTo(h * .05, wl + h * .09); ctx.lineTo(h * .035, wl); ctx.lineTo(-h * .035, wl); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// lanterns(ctx, t, o): the four lanterns on one ground line (SPOT.ground) at SPOT.lanternX, each in its chapter colour. o { y, h (300),
//   lit [l1..l4] (0..1 each) or n (the first n lit), weights 0..1 (all), u 0..1 (they rise in one after another), a, labels (true: WAY n
//   above each), xs, groundLine (true) }
export function lanterns(ctx, t, o = {}) {
  const y = o.y ?? SPOT.ground, h = o.h ?? 300, xs = o.xs || SPOT.lanternX, u = o.u ?? 1, a = o.a ?? 1; if (a <= 0 || u <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  if (o.groundLine !== false) { ctx.fillStyle = rgba(INK.sub, .45 * clamp(u * 3)); ctx.fillRect(xs[0] - 260, y, (xs[3] - xs[0]) + 520, 2); }
  xs.forEach((x, i) => { const ui = clamp(u * 1.6 - i * .2); if (ui <= 0) return; const lit = o.lit ? o.lit[i] : clamp((o.n ?? 4) - i);
    ctx.save(); ctx.translate(0, (1 - expoOut(ui)) * 60); ctx.globalAlpha *= clamp(ui * 3);
    lantern(ctx, x, y, h, t, { col: WAYC[i + 1], lit, weight: o.weights ?? 0 });
    if (o.labels !== false) caps(ctx, `WAY ${i + 1}`, x, y - h - 58, ui, { size: 20, col: mixHex(WAYC[i + 1], P.cream, .3), align: 'center' });
    ctx.restore(); });
  ctx.restore();
}
// wayPips(ctx, x, y, n, t, o): the counting bar of the chapter cards and the HUD: four small lantern pips, the first n lit (each in its
//   colour), the n-th pulsing. o { size (14), gap (40), u, a }
export function wayPips(ctx, x, y, n, t, o = {}) {
  const s = o.size ?? 14, gap = o.gap ?? 40, u = o.u ?? 1; if (u <= 0) return; ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 2);
  for (let i = 0; i < 4; i++) { const xx = x + (i - 1.5) * gap, on = i < n, cur = i === n - 1, col = WAYC[i + 1];
    if (on) halo(ctx, xx, y, s * (cur ? 3.2 + .5 * Math.sin(t * 3) : 2.2), cur ? .6 : .35, col, '#ffffff');
    ctx.fillStyle = on ? col : rgba(INK.sub, .3); ctx.beginPath(); ctx.roundRect(xx - s * .45, y - s * .6, s * .9, s * 1.2, 3); ctx.fill(); }
  ctx.restore();
}
// waySign(ctx, n, x, y, s, t, o): the sign of each chapter (drawn in its colour): 1 a disc on a pedestal, struck through · 2 a round table
//   from above with chairs · 3 a crescent with three stars · 4 several bubbles of different sizes. o { u 0..1 (draws in), a }
export function waySign(ctx, n, x, y, s, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const col = WAYC[n], e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 2); ctx.translate(x, y); ctx.scale(s / 100, s / 100);
  halo(ctx, 0, 0, 160, .35, col, '#ffffff'); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (n === 1) { ctx.beginPath(); ctx.moveTo(-26, 70); ctx.lineTo(-18, -10); ctx.lineTo(18, -10); ctx.lineTo(26, 70); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -40, 24, 0, 7); ctx.fill(); ctx.strokeStyle = P.cream; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-60, -70); ctx.lineTo(lerp(-60, 60, e), lerp(-70, 80, e)); ctx.stroke(); }
  if (n === 2) { ctx.fillStyle = rgba(col, .25); ctx.beginPath(); ctx.arc(0, 0, 46, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(0, 0, 46, 0, Math.PI * 2 * e); ctx.stroke(); ctx.fillStyle = col; for (let i = 0; i < 7; i++) { if (i / 7 > e) break; const q = i / 7 * Math.PI * 2 - Math.PI / 2; ctx.save(); ctx.translate(Math.cos(q) * 74, Math.sin(q) * 74); ctx.rotate(q + Math.PI / 2); ctx.beginPath(); ctx.roundRect(-13, -8, 26, 16, 4); ctx.fill(); ctx.restore(); } ctx.strokeStyle = P.cream; ctx.setLineDash([4, 7]); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 100, 0, Math.PI * 2 * e); ctx.stroke(); ctx.setLineDash([]); }
  if (n === 3) { ctx.beginPath(); ctx.arc(-6, 0, 50, .9, 5.4); ctx.arc(14, -6, 40, 5.0, 1.3, true); ctx.closePath(); ctx.fill(); for (const [sx, sy, r] of [[56, -54, 9], [74, 10, 6], [40, 52, 7]]) { ctx.beginPath(); for (let k = 0; k < 8; k++) { const q = k / 8 * Math.PI * 2, rr = k % 2 ? r * .4 : r * 1.3; ctx.lineTo(sx + Math.cos(q) * rr * e, sy + Math.sin(q) * rr * e); } ctx.closePath(); ctx.fill(); } }
  if (n === 4) { for (const [bx, by, r] of [[-46, 12, 30], [10, -26, 22], [48, 26, 16], [-6, 52, 11]]) { ctx.beginPath(); ctx.ellipse(bx, by, r * 1.18 * e, r * e, 0, 0, 7); ctx.stroke(); } }
  ctx.restore();
}
// chapterCard(ctx, t, o): THE CHAPTER CARD "WAY n OF 4" (REGELN §13.12: own colour, own sign, the counting bar). Centred: the sign (y 250),
//   WAY n OF 4 in caps in the chapter colour (y 400), the title in serif (y 500 ff., 2 lines max), the four pips (y 690). o { n, u 0..1 (in),
//   out 0..1, title (default WAYT[n]), y (shift), a }
export function chapterCard(ctx, t, o = {}) {
  const n = o.n ?? 1, u = clamp(o.u ?? 1), out = clamp(o.out ?? 0); if (u <= 0 || out >= 1) return; const dy = o.y ?? 0, col = WAYC[n];
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * (1 - quartIO(out)); ctx.translate(0, dy - 40 * quartIO(out));
  if (!o.noSign) waySign(ctx, n, 960, 250, 100, t, { u: span(u, 0, .45) });   // o.noSign: the shot draws the sign itself (c06: the sign becomes the place)
  caps(ctx, `WAY ${n} OF 4`, 960, 408, span(u, .15, .55), { size: 34, col, align: 'center', spacing: .3 });
  const ls = wrap(o.title || WAYT[n], 86, 1500); ls.forEach((ln, i) => big(ctx, ln, 960, 520 + i * 96, 86, span(u, .25 + i * .1, .8 + i * .1), { align: 'center' }));
  wayPips(ctx, 960, 560 + ls.length * 96, n, t, { u: span(u, .5, 1), size: 18, gap: 52 });
  ctx.restore();
}

// ======================================================================= QUOTE CARDS (Q1-Q8; Q3 Altman and Q7 the Dalai Lama are picture only)
// QUOTES101: exact wording from audio/timing.json quotes (= skript-v3 cards, faktencheck.md wins). warm = words that glow gold. pic = not
//   spoken (all words rise at o.t0 in a quick cascade; mark = the part that gets a gold marker).
export const QUOTES101 = {
  Q1: { name: 'John Maynard Keynes', role: 'ECONOMIST', src: '1930', text: 'for the first time since his creation man will be faced with his real, his permanent problem', warm: ['permanent', 'problem'] },
  Q2: { name: 'Rayan Krishnan', role: 'VALS AI', src: 'THE NEW YORK TIMES · MAY 26, 2026', text: 'People are matter-of-factly saying that they are looking to build a machine God.', warm: ['machine', 'God.'] },
  Q3: { name: 'Sam Altman', role: 'CEO OF OPENAI', src: 'ON X · OCT. 3, 2026', text: 'I am very uncomfortable about people trying to ascribe religious force or a surrender of human judgment to AI models, and think it is a real safety issue.', pic: true, mark: 'a real safety issue.' },
  Q4: { name: 'Dr. Mohammed Gamal Abdelnour', role: 'OXFORD CENTRE FOR MUSLIM-CHRISTIAN STUDIES · AL-AZHAR UNIVERSITY', src: 'RELIGIONS · JUNE 2025', text: 'Muslims can encounter AI not with fear, but with discernment and moral clarity.', warm: ['discernment'] },
  Q5: { name: 'Swami Sarvapriyananda', role: 'HINDU TEACHER', src: 'OCT. 2026', text: 'what it is that distinguishes us, makes us unique, and where we should invest ourselves', warm: ['unique,'] },
  Q6: { name: 'Thabiso Bob Mbuyisa and Nozibusiso Innocentia Bhengu', role: 'ON UBUNTU', src: 'MAIL & GUARDIAN · SEPT. 16, 2026', text: 'intelligence should never be confused with wisdom', warm: ['wisdom'] },
  Q7: { name: 'The Dalai Lama', role: 'MIND & LIFE DIALOGUE', src: 'OCT. 2025', text: 'If we can hold these kind of dialogues every now and then it will be really wonderful.', pic: true, mark: 'these kind of dialogues' },
  Q8: { name: 'Abraham Joshua Heschel', role: 'RABBI', src: '1951', text: 'the Sabbaths are our great cathedrals', warm: ['cathedrals'] },
  BT: { name: 'Officials', role: 'GELEPHU, BHUTAN', src: 'AFP AND AP VIA AL JAZEERA · NOV. 2026', text: 'a physical form of prayer made permanent in stone and earth.', warm: ['prayer'] },
};
// quoteCard101(ctx, t, Tm, id, o): THE QUOTE CARD. Left: the speaker plate (gold rule, name in serif, role and source in caps). Right: the
//   ORIGINAL wording in serif; every word rises when the narrator says it (matched in order inside the quote span of the timing file; words he
//   does not say rise with their neighbour); a picture-only card (pic) rises word by word from o.t0 over 1.2 s and its `mark` gets a gold
//   marker from o.t0 + 1.4 s. o { u 0..1 (plate in), out 0..1, x (quote column, 700), y (centre of the quote block, 470), w (1080), size
//   (auto), t0 (pic cards / no spoken span: the start), span [s, e] (override the spoken span: e.g. the BT card), compact (true: the
//   plate sits ABOVE the quote, for cards in a row), a, plateX (170) }. Returns the quote block rect [x, y, w, h].
export function quoteCard101(ctx, t, Tm, id, o = {}) {
  const M = o.meta || QUOTES101[id]; if (!M) return null; const u = clamp(o.u ?? 1), out = clamp(o.out ?? 0); if (u <= 0 || out >= 1) return null;
  const q = Tm.quote(id), sp = o.span || (q && !M.pic ? [q.start, q.end] : null);
  const toks = M.text.split(' '), n = M.text.length, size = o.size ?? (n < 60 ? 70 : n < 110 ? 60 : n < 160 ? 50 : 42), x = o.x ?? 700, w = o.w ?? 1080;
  // the rise time of every token
  const tt = []; if (sp) { const ws = Tm.words.filter((wd) => wd.s >= sp[0] - .05 && wd.s <= sp[1] + .05); const nm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, ''); let j = 0, last = sp[0];
    for (const tk of toks) { let hit = -1; for (let k = j; k < Math.min(ws.length, j + 6); k++) if (nm(ws[k].w) === nm(tk) || (nm(tk) === 'ai' && /^a\.?i\.?$/i.test(ws[k].w))) { hit = k; break; } if (hit >= 0) { last = ws[hit].s; j = hit + 1; } tt.push(last); } }
  else { const t0 = o.t0 ?? 0; toks.forEach((_, i) => tt.push(t0 + 1.2 * i / Math.max(1, toks.length - 1))); }
  const lines = []; let cur = [], cw = 0; toks.forEach((tk, i) => { const ww = measure(tk + ' ', size, true); if (cw + ww > w && cur.length) { lines.push(cur); cur = []; cw = 0; } cur.push(i); cw += ww; }); if (cur.length) lines.push(cur);
  const lh = size * 1.22, y0 = Math.round((o.y ?? 470) - (lines.length - 1) * lh / 2);
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 2) * (1 - quartIO(out));
  const k = rise(u);
  if (o.compact) { const px = x; caps(ctx, M.name.toUpperCase(), px, y0 - size * 1.35, u, { size: 20, col: GOLD.lit }); caps(ctx, `${M.role} · ${M.src}`, px, y0 - size * 1.35 + 28, span(u, .3, 1), { size: 15, col: INK.faint }); }
  else { const px = o.plateX ?? 170, py = y0 - size * .2, nl = wrap(M.name, 50, 430, true, 400);
    ctx.fillStyle = rgba(GOLD.lit, k); ctx.fillRect(px - 26, py - 52, 5, (150 + nl.length * 56) * k);
    nl.forEach((ln, i) => big(ctx, ln, px, py + i * 56, 50, u)); const rl = wrap(M.role, 18, 400, false, 600); const yr = py + (nl.length - 1) * 56;
    rl.forEach((ln, i) => caps(ctx, ln, px + 2, yr + 48 + i * 28, span(u, .25, 1), { size: 18 }));
    caps(ctx, M.src, px + 2, yr + 60 + rl.length * 28 + 12, span(u, .4, 1), { size: 15, col: INK.faint });
    if (M.pic) caps(ctx, 'NOT SPOKEN · ON SCREEN ONLY', px + 2, yr + 100 + rl.length * 28 + 12, span(u, .5, 1), { size: 13, col: INK.faint }); }
  T(ctx, '“', x - size * .62, y0 + size * .32, { size: size * 2, serif: true, col: GOLD.lit, a: .85 * k });
  const warm = new Set((M.warm || []).map((s) => s.toLowerCase()));
  // the gold marker of a picture card
  if (M.mark) { const mk = M.mark.split(' '), mi = toks.findIndex((_, i) => mk.every((m, j) => toks[i + j] === m)); if (mi >= 0) { const mu = span(t, (o.t0 ?? (sp ? sp[0] : 0)) + 1.4, (o.t0 ?? (sp ? sp[0] : 0)) + 2.2);
    if (mu > 0) lines.forEach((ln, li) => { const idx = ln.filter((i) => i >= mi && i < mi + mk.length); if (!idx.length) return; let xx = x; for (const i of ln) { if (i === idx[0]) break; xx += measure(toks[i] + ' ', size, true); } const ww = idx.reduce((s, i) => s + measure(toks[i] + ' ', size, true), 0); ctx.fillStyle = rgba(PAPER.mark, .45); ctx.fillRect(xx - 6, y0 + li * lh - size * .8, (ww + 4) * sineIO(mu), size * 1.02); }); } }
  lines.forEach((ln, li) => { let xx = x; for (const i of ln) { const kk = span(t, tt[i] - .1, tt[i] + .3); if (kk > 0) maskLine(ctx, [[toks[i], warm.has(toks[i].toLowerCase()) ? .9 : 0]], xx, y0 + li * lh, size, rise(kk), { glow: true }); xx += measure(toks[i] + ' ', size, true); } });
  ctx.restore(); return [x, y0 - size, w, lines.length * lh];
}

// ======================================================================= small shared parts
// chatWindow(ctx, t, o): a rebuilt chat window (no logo): rounded panel, a header bar with a small cyan disc, messages as bubbles.
//   o { x, y, w, h, msgs: [{ who: 'you' | 'ai', text, u }], u (panel in), a, typing 0..1 (a caret blinks in the input line), input ('') }
export function chatWindow(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = o.x ?? 560, y = o.y ?? 160, w = o.w ?? 800, h = o.h ?? 600;
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 2.5); ctx.translate(0, (1 - expoOut(u)) * 40);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 10, y + 16, w, h, 22); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#1d2a66'], [1, '#121b4a']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.fill(); ctx.strokeStyle = rgba('#7f93d6', .45); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = rgba('#0b1236', .6); ctx.beginPath(); ctx.roundRect(x, y, w, 70, [22, 22, 0, 0]); ctx.fill(); machine(ctx, x + 44, y + 35, 13, t, { think: .3 }); K.uiBar(ctx, x + 72, y + 28, 120, 12, rgba('#a9b2d8', .5));
  let yy = y + 110; for (const m of o.msgs || []) { const mu = clamp(m.u ?? 1); if (mu <= 0) continue; const size = m.size ?? 30, ls = wrap(m.text, size, w * .62, false, 500), bh = ls.length * size * 1.35 + 28, bw = Math.max(...ls.map((s) => measure(s, size, false, 500))) + 40, me = m.who === 'you', bx = me ? x + w - 30 - bw : x + 30;
    ctx.save(); ctx.globalAlpha *= clamp(mu * 2.5); ctx.translate(0, (1 - expoOut(mu)) * 20); ctx.fillStyle = me ? rgba(GOLD.lit, .92) : rgba(CYAN.deep, .9); ctx.beginPath(); ctx.roundRect(bx, yy, bw, bh, 18); ctx.fill();
    ls.forEach((s, i) => T(ctx, s, bx + 20, yy + 14 + size + i * size * 1.35 - 6, { size, weight: 500, col: me ? '#2a1c08' : P.cream })); ctx.restore(); yy += bh + 22; }
  ctx.fillStyle = rgba('#0b1236', .7); ctx.beginPath(); ctx.roundRect(x + 24, y + h - 84, w - 48, 58, 29); ctx.fill();
  if (o.input) T(ctx, o.input, x + 54, y + h - 46, { size: 26, weight: 500, col: P.cream });
  if ((o.typing ?? 0) > 0 && Math.sin(t * 7) > 0) { const cx = x + 56 + (o.input ? measure(o.input, 26, false, 500) + 4 : 0); ctx.fillStyle = rgba(P.cream, .9 * o.typing); ctx.fillRect(cx, y + h - 70, 3, 30); }
  ctx.restore();
}
// countryOutline(ctx, name, x, y, s, o): simple outlines (no flags) for 'california', 'europe'. o { col, fill, lw, u (draws in), a }
const OUTL = {
  california: [[0, 0], [.18, .02], [.2, .32], [.58, .62], [.62, .74], [.6, .82], [.66, .9], [.58, 1], [.38, .98], [.36, .9], [.22, .78], [.16, .6], [.1, .52], [.04, .34], [.06, .2]],
  europe: [[.08, .62], [.18, .5], [.14, .42], [.26, .36], [.3, .22], [.42, .18], [.46, .06], [.58, .02], [.66, .1], [.62, .2], [.74, .18], [.9, .24], [.96, .4], [.86, .52], [.92, .66], [.78, .72], [.66, .64], [.62, .8], [.54, .72], [.46, .86], [.4, .74], [.3, .8], [.22, .7], [.12, .74]],
};
export function countryOutline(ctx, name, x, y, s, o = {}) {
  const pts = OUTL[name]; if (!pts) return; const u = clamp(o.u ?? 1); if (u <= 0) return;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(x + px * s, y + py * s) : ctx.moveTo(x + px * s, y + py * s))); ctx.closePath();
  if (o.fill !== false) { ctx.fillStyle = rgba(o.fillCol || STEEL.shade, .35 * u); ctx.fill(); }
  ctx.strokeStyle = o.col || STEEL.lit; ctx.lineWidth = o.lw ?? 3; ctx.lineJoin = 'round'; ctx.setLineDash([2000 * u, 4000]); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
}
