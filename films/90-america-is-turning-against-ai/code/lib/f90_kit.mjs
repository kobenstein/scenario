// Film 90 kit · "America Is Turning Against AI" · owned by the LEAD (builders import, never edit; wishes go into the report, own helpers into
// lib/f90_b1.mjs / f90_b2.mjs / f90_b3.mjs). Base: lib/base_kit.mjs (type, documents, posts, quote / name cards, machine disc, carriers) on
// lib/f10_editorial.mjs (palette P, du() = you in the yellow coat, person(), finish()).
// RULES for every draw function in this film:
//   · pure function of t, seeded randomness only (prng), no canvas / pattern object created per frame
//   · NEVER ctx.setTransform / resetTransform (the carriers wrap whole shots in ctx.transform); use save / translate / scale / restore
//   · design space 1920×1080; the subtitle band (y > 860) carries no type and no key object
//   · colour code (MOTION §4): people / vote / pen = gold · you = the yellow coat · machines, labs' AI, data centers = cyan ·
//     institutions = night blue + pale steel · evidence = cream paper / night-blue post cards · NO red, NO party blue, NO flags
//   · figures stand upright (REGELN §13.14); people are editorial silhouettes without faces
import { Path2D } from '@napi-rs/canvas';
import * as B from './base_kit.mjs';
export * from './base_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, rad, lin, prng, drift, halo, stars, T, big, caps, capsW, measure, wrap, rise, maskLine, INK, PAPER, CYAN, du, person } = B;
export const PRINT90 = { grain: 12, floor: 3, vig: .5 };
export const GOLD = { core: '#fff6d6', lit: '#f6dc96', base: '#e2b862', shade: '#9a7038', deep: '#4a3320' };
export const STEEL = { core: '#eef6ff', lit: '#cfe0f4', base: '#a9c8ea', shade: '#55719f', deep: '#1c2a55' };
export const AMBER = { core: '#fff0dc', lit: '#ffc988', base: '#ffb35c', shade: '#a8612a', deep: '#4a2410' };
export const NIGHT = { a: '#0b1338', b: '#111b4a', c: '#18245c', d: '#22306e', edge: '#2c3d84' };
export const lerpPt = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];

// ======================================================================= camera for a composed world (no setTransform)
// view(ctx, c, d, fn): draws fn in a plane at depth d (0 far … 1 focus … >1 near). c = { x, y, z, fx, fy }: pan (px at the focus plane),
// zoom z, zoom centre (fx, fy). Far planes move and zoom less → parallax.
export function view(ctx, c, d, fn) {
  const z = Math.pow(c.z ?? 1, d), fx = c.fx ?? W / 2, fy = c.fy ?? H / 2;
  ctx.save(); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx - (c.x ?? 0) * d, -fy - (c.y ?? 0) * d); fn(z); ctx.restore();
}
export const viewPt = (c, d, x, y) => { const z = Math.pow(c.z ?? 1, d), fx = c.fx ?? W / 2, fy = c.fy ?? H / 2; return [fx + (x - fx - (c.x ?? 0) * d) * z, fy + (y - fy - (c.y ?? 0) * d) * z, z]; };

// ======================================================================= the data center (machine in the world: cyan, LOW and WIDE, never a tower)
// dataCenter(ctx, x, y, w, h, t, o): (x, y) = bottom left on the ground. o { a, glow (halo strength), vents 0..1 (how many stripes lit),
// fans (true), seed }. Returns { top, x, y, w, h }.
export function dataCenter(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; const g = o.glow ?? 1, vents = o.vents ?? 1;
  ctx.save(); ctx.globalAlpha *= a;
  if (g > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(x + w / 2, y - h * .6); ctx.scale(1, .32);
    ctx.fillStyle = rad(ctx, 0, 0, w * .75, [[0, rgba(CYAN.body, .22 * g)], [.45, rgba(CYAN.deep, .12 * g)], [1, rgba(CYAN.deep, 0)]]); ctx.beginPath(); ctx.arc(0, 0, w * .75, 0, 7); ctx.fill(); ctx.restore(); }
  // body: two stepped volumes (main hall + a lower annex), flat
  const body = (bx, bw, bh, k) => { ctx.fillStyle = lin(ctx, 0, y - bh, 0, y, [[0, mixHex(NIGHT.d, CYAN.deep, .25 * k)], [1, NIGHT.a]]); ctx.fillRect(bx, y - bh, bw, bh);
    ctx.fillStyle = rgba(CYAN.body, .18 * k); ctx.fillRect(bx, y - bh, bw, 2.5); };
  body(x + w * .78, w * .22, h * .62, .7); body(x, w * .8, h, 1);
  // vent stripes: rows of thin cyan slots that breathe one after another
  const rows = 3, cols = Math.max(6, Math.round(w / 46));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const k = (r * cols + c) / (rows * cols); if (k > vents) continue;
    const vx = x + w * .04 + c * (w * .72 / cols), vy = y - h * (.78 - r * .22), br = .45 + .35 * Math.sin(t * 1.1 + c * .7 + r * 1.9);
    ctx.fillStyle = rgba(mixHex(CYAN.body, CYAN.core, br * .5), .35 + .45 * br); ctx.fillRect(vx, vy, w * .72 / cols * .62, Math.max(2, h * .05));
  }
  // annex window band
  ctx.fillStyle = rgba(CYAN.body, .35 + .1 * Math.sin(t * .9)); ctx.fillRect(x + w * .8, y - h * .38, w * .18, Math.max(2, h * .045));
  // roof fans: discs with turning blades
  if (o.fans !== false) for (let i = 0; i < Math.max(3, Math.round(w / 140)); i++) {
    const fx = x + w * (.08 + i * .72 / Math.max(3, Math.round(w / 140))), fy = y - h - h * .07, fr = h * .1;
    ctx.fillStyle = NIGHT.c; ctx.fillRect(fx - fr * 1.2, fy, fr * 2.4, h * .07);
    ctx.save(); ctx.translate(fx, fy); ctx.scale(1, .32); ctx.fillStyle = rgba(CYAN.deep, .9); ctx.beginPath(); ctx.arc(0, 0, fr, 0, 7); ctx.fill();
    ctx.rotate(t * 2.2 + i); ctx.fillStyle = rgba(CYAN.body, .55); for (let b = 0; b < 3; b++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); ctx.ellipse(fr * .45, 0, fr * .45, fr * .16, 0, 0, 7); ctx.fill(); } ctx.restore();
  }
  ctx.restore();
  return { top: y - h, x, y, w, h };
}

// ======================================================================= small buildings of the town (houses with gold windows)
function house(ctx, x, y, w, h, lit, seed, t) {
  const r = prng(seed), roof = h * (.35 + r() * .2);
  ctx.fillStyle = lin(ctx, 0, y - h - roof, 0, y, [[0, NIGHT.c], [1, NIGHT.a]]);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.lineTo(x + w / 2, y - h - roof); ctx.lineTo(x + w, y - h); ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(P.blue1, .35); ctx.beginPath(); ctx.moveTo(x + w / 2, y - h - roof); ctx.lineTo(x + w, y - h); ctx.lineTo(x + w, y - h + 3); ctx.lineTo(x + w / 2, y - h - roof + 3); ctx.closePath(); ctx.fill();
  const nw = w > 40 ? 2 : 1;
  for (let i = 0; i < nw; i++) { const on = r() < .75 ? lit : lit * .25, fl = .85 + .15 * Math.sin(t * (.4 + r()) + seed);
    const wx = x + w * (nw === 1 ? .38 : .2 + i * .42), wy = y - h * .62, ww = w * .2, wh = h * .28;
    ctx.fillStyle = on > .05 ? mixHex(NIGHT.b, GOLD.lit, on * fl) : NIGHT.b; ctx.fillRect(wx, wy, ww, wh);
    if (on > .3) halo(ctx, wx + ww / 2, wy + wh / 2, ww * 2.2, .18 * on, P.halo0, GOLD.core); }
}

// ======================================================================= THE LEITBILD: the polling place at the edge of town
// town(ctx, t, o): full frame. o {
//   cam { x, y, z, fx, fy } (view() camera; z 1 = the thumbnail framing), door 0..1 (the door's light; 1 = open wide, the path glows),
//   lights 0..1 (house lights), dc 0..1 (the data center's presence/glow), you { x (design px on the ground), walk (phase, or null = stand),
//   a, dir }, figures 0..1 (small people walk toward the door, E.12), lines 0..1 (power lines drawn), sign (true: VOTE over the door), a }
// returns { door: [x, y, w, h] (screen rect of the lit door), you: [x, y], dc: rect, station: [x, y, w, h] } in screen coords.
export const TOWN = { hor: 700, gy: 842, st: { x: 1010, w: 330, h: 150 }, dc: { x: 380, w: 1500, h: 150 } };
export function town(ctx, t, o = {}) {
  const c = o.cam || {}, a = o.a ?? 1, door = clamp(o.door ?? .35), lights = o.lights ?? 1, dcA = o.dc ?? 1, hor = TOWN.hor, gy = TOWN.gy;
  const res = {};
  ctx.save(); ctx.globalAlpha *= a;
  // sky (far, d .1)
  view(ctx, c, .1, () => {
    ctx.fillStyle = lin(ctx, 0, -200, 0, hor, [[0, P.night0], [.6, P.night1], [1, mixHex(P.ind0, CYAN.deep, .12 * dcA)]]); ctx.fillRect(-W, -H, W * 3, hor + H);
    stars(ctx, 9, 90, t, [-200, -100, W + 400, hor * .75], .55);
  });
  // the data center on the horizon (d .35): low, wide, cyan; power lines walk toward town
  view(ctx, c, .35, () => {
    const D = TOWN.dc, dcR = dataCenter(ctx, D.x, hor + 4, D.w, D.h, t, { a: dcA, glow: dcA });
    if (dcR) res.dc = [D.x, hor + 4 - D.h, D.w, D.h];
    // far ground band in front of it (the same ground continues to the front: one ground, §13.11)
    ctx.fillStyle = lin(ctx, 0, hor, 0, hor + 60, [[0, mixHex(NIGHT.a, CYAN.deep, .15 * dcA)], [1, NIGHT.a]]); ctx.fillRect(-W, hor + 2, W * 3, 400);
  });
  // power lines from the data center to the town (d .55): pylons + sagging wires, drawn by o.lines
  const ln = o.lines ?? 1;
  view(ctx, c, .55, () => {
    if (ln <= 0) return; const py = [[360, 736], [160, 748], [-40, 760]], top = 64;
    ctx.strokeStyle = rgba(P.blue1, .9); ctx.lineWidth = 2.2;
    py.forEach(([x, y], i) => { const k = span(ln, i * .2, i * .2 + .35); if (k <= 0) return; const hh = top * (1 - i * .08) * k;
      ctx.beginPath(); ctx.moveTo(x - 10, y); ctx.lineTo(x, y - hh); ctx.lineTo(x + 10, y); ctx.moveTo(x - 14, y - hh * .82); ctx.lineTo(x + 14, y - hh * .82); ctx.stroke(); });
    let prev = [560, 700 - 40]; ctx.strokeStyle = rgba(CYAN.body, .28); ctx.lineWidth = 1.4;
    py.forEach(([x, y], i) => { const k = span(ln, .1 + i * .2, .45 + i * .2); if (k <= 0) return; const hh = top * (1 - i * .08), q = [x, y - hh * .82];
      ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); const mx = lerp(prev[0], q[0], .5), my = Math.max(prev[1], q[1]) + 16; const e = lerpPt(prev, q, k); ctx.quadraticCurveTo(lerp(prev[0], mx, k), lerp(prev[1], my, k), e[0], e[1]); ctx.stroke(); prev = q; });
  });
  // the town: rows of small houses at the left (d .75)
  view(ctx, c, .75, () => {
    const r = prng(41); let x = -260;
    while (x < 900) { const w = 46 + r() * 50, h = 30 + r() * 26, y = 768 + r() * 10; house(ctx, x, y, w, h, lights, Math.floor(x * 7 + 3), t); x += w + 12 + r() * 30; }
  });
  // ground (d 1): ONE ground from the horizon to the front, a path of light to the door
  const S = TOWN.st;
  view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, 760, 0, H + 200, [[0, NIGHT.a], [.5, mixHex(NIGHT.a, P.night0, .4)], [1, P.night0]]); ctx.beginPath(); ctx.moveTo(-W, 790); ctx.bezierCurveTo(300, 776, 900, 770, W * 2, 786); ctx.lineTo(W * 2, H * 2); ctx.lineTo(-W, H * 2); ctx.fill();
    // the path: from the lower left to the station door, lit by the door
    const dx = S.x + S.w / 2, pth = new Path2D(); pth.moveTo(dx - 26, gy - 12); pth.bezierCurveTo(dx - 60, 880, 640, 930, 360, H + 60); pth.lineTo(520, H + 60); pth.bezierCurveTo(780, 940, dx - 20, 884, dx + 26, gy - 12); pth.closePath();
    ctx.fillStyle = lin(ctx, 0, gy, 0, H + 60, [[0, rgba(GOLD.lit, .16 + .3 * door)], [1, rgba(GOLD.shade, .05 + .08 * door)]]); ctx.fill(pth);
    // the polling station: a school-hall shape, flat roof with a low gable over the entrance
    const sx = S.x, sy = gy - 12, sw = S.w, sh = S.h;
    halo(ctx, sx + sw / 2, sy - sh * .35, sw * (1.1 + .5 * door), .2 + .25 * door, P.halo0, GOLD.core);
    ctx.fillStyle = lin(ctx, 0, sy - sh, 0, sy, [[0, NIGHT.d], [1, NIGHT.b]]); ctx.fillRect(sx, sy - sh, sw, sh);
    ctx.fillStyle = NIGHT.c; ctx.beginPath(); ctx.moveTo(sx + sw * .34, sy - sh); ctx.lineTo(sx + sw / 2, sy - sh - 40); ctx.lineTo(sx + sw * .66, sy - sh); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(P.blue1, .5); ctx.fillRect(sx - 6, sy - sh - 6, sw + 12, 7);
    // windows: three warm ones on each side of the door
    for (const side of [-1, 1]) for (let i = 0; i < 2; i++) {
      const wx = sx + sw / 2 + side * (64 + i * 62) - (side < 0 ? 40 : 0), wy = sy - sh * .66, ww = 40, wh = 52, fl = .9 + .1 * Math.sin(t * .7 + i + side);
      ctx.fillStyle = mixHex(NIGHT.b, GOLD.lit, lights * fl); ctx.fillRect(wx, wy, ww, wh); ctx.fillStyle = rgba(NIGHT.b, .8); ctx.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); ctx.fillRect(wx, wy + wh * .45, ww, 3);
    }
    // the door: a tall gold rectangle; its light spills on the ground
    const dw = 46 + door * 10, dh = 84, dX = sx + sw / 2 - dw / 2, dY = sy - dh;
    ctx.fillStyle = lin(ctx, 0, dY, 0, sy, [[0, GOLD.core], [1, GOLD.lit]]); ctx.fillRect(dX, dY, dw, dh);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, sy, 0, sy + 120, [[0, rgba(GOLD.lit, .35 + .35 * door)], [1, rgba(GOLD.lit, 0)]]);
    ctx.beginPath(); ctx.moveTo(dX, sy); ctx.lineTo(dX + dw, sy); ctx.lineTo(dX + dw + 90 + door * 80, sy + 120); ctx.lineTo(dX - 90 - door * 80, sy + 120); ctx.closePath(); ctx.fill(); ctx.restore();
    if (o.sign !== false) { ctx.fillStyle = rgba(P.night0, .6); ctx.fillRect(sx + sw / 2 - 52, sy - sh + 14, 104, 30); T(ctx, 'VOTE', sx + sw / 2, sy - sh + 37, { size: 22, weight: 600, col: GOLD.core, align: 'center', spacing: .32 }); }
    res.door = (() => { const p = viewPt(c, 1, dX, dY), q = viewPt(c, 1, dX + dw, sy); return [p[0], p[1], q[0] - p[0], q[1] - p[1]]; })();
    res.station = (() => { const p = viewPt(c, 1, sx, sy - sh), q = viewPt(c, 1, sx + sw, sy); return [p[0], p[1], q[0] - p[0], q[1] - p[1]]; })();
    // small figures walking toward the door (E.12)
    const fg = o.figures ?? 0;
    for (let i = 0; i < 5 && fg > 0; i++) { const k = clamp(fg * 1.4 - i * .12); if (k <= 0) continue; const u = clamp((t * .05 + i * .19) % 1 * .7 + .2);
      const px = lerp(470 + i * 30, dX + dw / 2 - 30, u), pyy = lerp(1000, gy - 4, Math.pow(u, .8)), hh = lerp(92, 38, u);
      ctx.save(); ctx.globalAlpha *= k * (1 - span(u, .85, 1)); person(ctx, px, pyy, hh, { pose: 'walk', walk: t * 4.6 + i * 2, dir: 1, light: 1 }); ctx.restore(); }
    // you: tiny in the yellow coat on the path
    const Y = o.you || {}; if ((Y.a ?? 1) > 0) {
      const ux = Y.x ?? 760, uy = Y.y ?? 902, uh = Y.h ?? 64;
      ctx.save(); ctx.globalAlpha *= Y.a ?? 1; du(ctx, ux, uy, uh, Y.walk != null ? { pose: 'walk', walk: Y.walk, dir: Y.dir ?? 1, light: 1, back: .5 } : { pose: Y.pose || 'stand', look: Y.look ?? .25, dir: Y.dir ?? 1, light: 1, back: .6 }); ctx.restore();
      res.you = viewPt(c, 1, ux, uy - uh);
    }
  });
  ctx.restore();
  return res;
}

// ======================================================================= THE BOOTH (inside the leitbild): two panels, narrow shelf, lamp, ballot, pen on a chain
// booth(ctx, t, o): full frame, seen from the front a little above. o {
//   lamp 0..1 (+ .x swell), ballot (true | false | fn(ctx, w, h) drawing ON the ballot in paper coords 0..BALLOT.w × 0..BALLOT.h),
//   pen { lift 0..1 (your hand takes it from the shelf to over the ballot), at: [u, v] target on the ballot (0..1), swing (extra sway) },
//   hand 0..1 (the yellow sleeve visible), cam { x, y, z, fx, fy }, a }
// returns { ballot: [x, y, w, h] (screen rect, flat), tip: [x, y] (pen tip), shelf: y }
export const BALLOT = { w: 620, h: 420 };
export const BOOTH = { shelfY: 700, bx: 650, by: 410 };   // ballot rect on the shelf: (bx, by) top-left, size BALLOT
export function booth(ctx, t, o = {}) {
  const c = o.cam || {}, a = o.a ?? 1, lamp = o.lamp ?? 1, res = {};
  ctx.save(); ctx.globalAlpha *= a;
  view(ctx, c, .6, () => {   // the hall behind: dark, a far row of other booths' lamps
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, P.night0], [1, NIGHT.a]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    for (let i = 0; i < 7; i++) { const x = -200 + i * 360; halo(ctx, x, 210, 120, .08, P.halo0, GOLD.lit); ctx.fillStyle = rgba(NIGHT.b, .9); ctx.fillRect(x - 90, 260, 180, 500); }
  });
  view(ctx, c, 1, () => {
    // back panel + the two side panels in perspective (an open box)
    const L = 360, R = 1560, top = 120, sh = BOOTH.shelfY;
    ctx.fillStyle = lin(ctx, 0, top, 0, sh, [[0, NIGHT.c], [1, NIGHT.d]]); ctx.fillRect(L + 120, top + 40, R - L - 240, sh - top);
    ctx.fillStyle = lin(ctx, L, 0, L + 120, 0, [[0, NIGHT.a], [1, NIGHT.b]]); ctx.beginPath(); ctx.moveTo(L - 60, 40); ctx.lineTo(L + 120, top + 40); ctx.lineTo(L + 120, sh + 10); ctx.lineTo(L - 60, H + 80); ctx.closePath(); ctx.fill();
    ctx.fillStyle = lin(ctx, R - 120, 0, R + 60, 0, [[0, NIGHT.b], [1, NIGHT.a]]); ctx.beginPath(); ctx.moveTo(R + 60, 40); ctx.lineTo(R - 120, top + 40); ctx.lineTo(R - 120, sh + 10); ctx.lineTo(R + 60, H + 80); ctx.closePath(); ctx.fill();
    // the lamp: a small shade at the top, a cone onto the shelf
    const lx = 960, ly = top + 52, sw = 1 + .06 * Math.sin(t * .8);
    ctx.fillStyle = NIGHT.edge; ctx.beginPath(); ctx.moveTo(lx - 70, ly); ctx.lineTo(lx + 70, ly); ctx.lineTo(lx + 40, ly - 34); ctx.lineTo(lx - 40, ly - 34); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, ly, 0, sh, [[0, rgba(GOLD.lit, .22 * lamp * sw)], [1, rgba(GOLD.lit, .07 * lamp)]]);
    ctx.beginPath(); ctx.moveTo(lx - 64, ly); ctx.lineTo(lx + 64, ly); ctx.lineTo(lx + 470, sh); ctx.lineTo(lx - 470, sh); ctx.closePath(); ctx.fill(); ctx.restore();
    halo(ctx, lx, ly + 4, 120, .5 * lamp, P.halo0, GOLD.core);
    // the shelf: a narrow slab with a lit top edge
    ctx.fillStyle = lin(ctx, 0, sh - 40, 0, sh + 30, [[0, mixHex(NIGHT.edge, GOLD.shade, .35 * lamp)], [1, NIGHT.c]]); ctx.beginPath(); ctx.moveTo(L + 40, sh - 64); ctx.lineTo(R - 40, sh - 64); ctx.lineTo(R + 10, sh + 18); ctx.lineTo(L - 10, sh + 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(GOLD.lit, .4 * lamp); ctx.fillRect(L - 10, sh + 14, R - L + 20, 4);
    ctx.fillStyle = NIGHT.a; ctx.fillRect(L - 10, sh + 18, R - L + 20, 26);
    // the ballot lying on the shelf (drawn flat-ish: a slight keystone)
    if (o.ballot !== false) {
      const bx = BOOTH.bx, by = BOOTH.by + 175, bw = BALLOT.w, bh = 175;   // seen at an angle: squashed to 175 px high
      ctx.save(); ctx.translate(bx, by); ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.moveTo(14, 8); ctx.lineTo(bw + 4, 8); ctx.lineTo(bw + 26, bh + 12); ctx.lineTo(-8, bh + 12); ctx.closePath(); ctx.fill();
      ctx.transform(1, 0, -.1, bh / BALLOT.h, 0, 0); ctx.translate(BALLOT.h * .1, 0);
      paper(ctx, 0, 0, BALLOT.w, BALLOT.h, lamp); if (typeof o.ballot === 'function') o.ballot(ctx, BALLOT.w, BALLOT.h); ctx.restore();
      res.ballot = [bx, by, bw, bh];
    }
    // the pen on its chain: the chain is fixed at the back panel, the pen rests on the shelf right of the ballot, or your hand lifts it
    const P0 = [1340, 470], rest = [1330, 666], lift = clamp(o.pen?.lift ?? 0), at = o.pen?.at || [.62, .55];
    const over = [BOOTH.bx + BALLOT.w * at[0] + 30, BOOTH.by + 175 + 175 * at[1] - 10];
    const sway = (o.pen?.swing ?? 0) * Math.sin(t * 2.1) * 10 + drift(t, 1.5, 4);
    const tip = [lerp(rest[0] - 60, over[0], sineIO(lift)) + sway * (1 - lift), lerp(rest[1], over[1], sineIO(lift)) - Math.sin(Math.PI * lift) * 60];
    const ang = lerp(-.12, -.62, sineIO(lift)), len = 150, end = [tip[0] + Math.cos(ang) * len, tip[1] + Math.sin(ang) * len];
    // chain: a catenary of links from P0 to the pen's end
    const n = 26, sag = 70 * (1 - lift * .6) + 30;
    for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(P0[0], end[0], u), y = lerp(P0[1], end[1], u) + Math.sin(Math.PI * u) * sag + Math.sin(t * 1.7 + u * 4) * 2 * (o.pen?.swing ?? .3);
      ctx.fillStyle = i % 2 ? rgba(GOLD.shade, .95) : rgba(GOLD.lit, .9); ctx.beginPath(); ctx.ellipse(x, y, 4.2, 2.6, ang + (i % 2) * 1.2, 0, 7); ctx.fill(); }
    ctx.fillStyle = NIGHT.edge; ctx.beginPath(); ctx.roundRect(P0[0] - 16, P0[1] - 22, 32, 44, 6); ctx.fill(); ctx.fillStyle = GOLD.shade; ctx.beginPath(); ctx.arc(P0[0], P0[1], 8, 0, 7); ctx.fill();
    pen(ctx, tip[0], tip[1], ang, len);
    // your hand (yellow sleeve) from the lower right
    const hd = clamp(o.hand ?? lift * 1.6);
    if (hd > 0) { const grip = lerpPt(tip, end, .32), from = [lerp(W + 200, grip[0] + 250, sineIO(hd)), lerp(H + 200, grip[1] + 205, sineIO(hd))];
      hand(ctx, from, grip, hd); }
    res.tip = viewPt(c, 1, tip[0], tip[1]); res.shelf = sh;
  });
  ctx.restore();
  return res;
}
// paper(): a cream sheet in paper coords with a faint grain edge
export function paper(ctx, x, y, w, h, lit = 1) {
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, mixHex(PAPER.body, PAPER.lit, lit)], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 5); ctx.fill();
}
// pen(): a plain pen (dark body, gold clip), tip at (x, y), pointing back along ang
export function pen(ctx, x, y, ang, len = 150) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = NIGHT.d; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(22, -6); ctx.lineTo(len, -9); ctx.lineTo(len + 8, 0); ctx.lineTo(len, 9); ctx.lineTo(22, 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(P.blue1, .8); ctx.fillRect(24, -8, len - 24, 3);
  ctx.fillStyle = GOLD.base; ctx.fillRect(len - 46, -11, 34, 4); ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.arc(1, 0, 2.5, 0, 7); ctx.fill();
  ctx.restore();
}
// hand(): your arm in the yellow sleeve from `from` to the grip point (a mitten-like hand, no fingers drawn in detail)
export function hand(ctx, from, grip, a = 1) {
  ctx.save(); ctx.globalAlpha *= clamp(a * 2); const dx = grip[0] - from[0], dy = grip[1] - from[1], ang = Math.atan2(dy, dx), L = Math.hypot(dx, dy);
  ctx.translate(from[0], from[1]); ctx.rotate(ang);
  const cuff = L - 44, sl = new Path2D();   // sleeve: short, tapers from 34 to 24 px half-width, rounded cuff
  sl.moveTo(-700, -40); sl.bezierCurveTo(cuff * .5, -32, cuff - 20, -26, cuff, -24); sl.quadraticCurveTo(cuff + 9, 0, cuff, 24); sl.bezierCurveTo(cuff - 20, 26, cuff * .5, 33, -700, 44); sl.closePath();
  ctx.fillStyle = lin(ctx, 0, -34, 0, 34, [[0, mixHex(P.coat, GOLD.core, .45)], [.45, P.coat], [1, mixHex(P.coat, P.night1, .6)]]); ctx.fill(sl);
  ctx.fillStyle = rgba(mixHex(P.coat, P.night1, .5), .55); ctx.beginPath(); ctx.moveTo(cuff - 14, -25); ctx.quadraticCurveTo(cuff - 5, 0, cuff - 14, 25); ctx.lineTo(cuff - 19, 25); ctx.quadraticCurveTo(cuff - 10, 0, cuff - 19, -25); ctx.closePath(); ctx.fill();   // cuff seam
  const skin = mixHex(P.shade0, P.night1, .35), lit = mixHex(P.shade0, P.halo0, .25);
  ctx.fillStyle = lin(ctx, 0, -20, 0, 20, [[0, lit], [1, skin]]);
  ctx.beginPath(); ctx.moveTo(cuff + 2, -18); ctx.bezierCurveTo(cuff + 22, -24, L + 6, -16, L + 7, -4); ctx.bezierCurveTo(L + 8, 10, L - 6, 20, cuff + 14, 20); ctx.quadraticCurveTo(cuff + 4, 18, cuff + 2, 0); ctx.closePath(); ctx.fill();   // the fist round the pen
  ctx.fillStyle = lit; ctx.beginPath(); ctx.ellipse(L - 2, -13, 11, 5.5, -.5, 0, 7); ctx.fill();   // the thumb over the pen
  ctx.restore();
}
// ======================================================================= the ballot (paper, full size)
// ballotFace(ctx, t, o): draws the ballot's content in paper coords (0..w, 0..h) — use inside booth({ ballot: (c, w, h) => … }) or with
// paperCard(). o { head, words: [[word, time]] question (or text + u), size, yes 0..1 (YES oval filled), no 0..1, strike 0..1 (a line through
// the question), rewrite: [[word, time, warm]] (a new question in gold over the wiped line), wipe 0..1 }
export function ballotFace(ctx, t, w, h, o = {}) {
  const pad = 44, size = o.size ?? 34;
  T(ctx, o.head ?? 'LOCAL BALLOT QUESTION', pad, pad + 14, { size: 17, weight: 600, col: PAPER.ink2, spacing: .16 });
  ctx.fillStyle = rgba(PAPER.ink, .55); ctx.fillRect(pad, pad + 30, w - pad * 2, 2);
  const wipe = clamp(o.wipe ?? 0);
  ctx.save(); ctx.globalAlpha *= 1 - wipe;
  let xx = pad, yy = pad + 92; const toks = o.words || (o.text || '').split(' ').map((s) => [s, -1]);
  for (const [wd, tw] of toks) { const ww = measure(wd + ' ', size, true); if (xx + ww > w - pad) { xx = pad; yy += size * 1.25; } const k = tw < 0 ? (o.u ?? 1) : span(t, tw - .08, tw + .3); if (k > 0) maskLine(ctx, [[wd, 0]], xx, yy, size, rise(k), { col: PAPER.ink, glow: false }); xx += ww; }
  if ((o.strike ?? 0) > 0) { ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(pad - 6, pad + 92 - size * .32); ctx.lineTo(pad - 6 + (w - pad * 2 + 12) * sineIO(o.strike), pad + 92 - size * .32); ctx.stroke(); }
  ctx.restore();
  if (o.rewrite) { let x2 = pad; const s2 = size * 1.35; for (const [wd, tw, warm] of o.rewrite) { const k = span(t, tw - .08, tw + .35); if (k > 0) maskLine(ctx, [[wd, warm ?? 1]], x2, pad + 110, s2, rise(k), { col: warm ? GOLD.shade : PAPER.ink, glow: false }); x2 += measure(wd + ' ', s2, true); } }
  // YES / NO ovals
  const oy = h - 92;
  [['YES', o.yes ?? 0], ['NO', o.no ?? 0]].forEach(([lb, f], i) => { const ox = pad + 20 + i * 200;
    ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(ox + 26, oy, 26, 15, 0, 0, 7); ctx.stroke();
    if (f > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(ox + 26, oy, 24, 13, 0, 0, 7); ctx.clip(); ctx.fillStyle = PAPER.ink; ctx.fillRect(ox, oy - 15, 52 * sineIO(f), 30); ctx.restore(); }
    T(ctx, lb, ox + 66, oy + 9, { size: 24, weight: 600, col: PAPER.ink, spacing: .14 }); });
  return { yes: [pad + 46, oy], no: [pad + 246, oy] };
}
// paperCard(ctx, x, y, w, h, t, fn, o): a sheet of paper on the night ground (shadow, slight tilt, rises in with o.u); fn(ctx, w, h) draws on it
export function paperCard(ctx, x, y, w, h, t, fn, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 80); ctx.rotate((o.rot ?? 0) + (1 - e) * .04 + drift(t, .002, o.seed ?? 3)); ctx.scale(o.s ?? 1, o.s ?? 1); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(10, 16, w, h, 6); ctx.fill();
  paper(ctx, 0, 0, w, h, 1); if (fn) fn(ctx, w, h);
  ctx.restore();
}

// ======================================================================= ballot cards (the 55 votes, Trenton's five, …)
// card55(ctx, x, y, w, t, o): a small ballot card centred at (x, y), height w * 1.3. o { flip 0..1 (pale → gold side; turns about its
// vertical axis), label (small place line, caps), mark (true: the brake mark on the gold side), a, rot }
export function card55(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * 1.3, f = clamp(o.flip ?? 0), sx = Math.abs(Math.cos(Math.PI * f)), gold = f > .5;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate((o.rot ?? 0) + drift(t, .01, x * .01)); ctx.scale(Math.max(.04, sx), 1);
  if (gold) halo(ctx, 0, 0, w * 1.1, .18, P.halo0, GOLD.core);
  ctx.fillStyle = gold ? lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.base]]) : lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, '#cfd4e6'], [1, '#8f98b8']]);
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, w * .08); ctx.fill();
  ctx.fillStyle = rgba(gold ? GOLD.deep : PAPER.ink, .45); for (let i = 0; i < 3; i++) ctx.fillRect(-w * .34, -h * .32 + i * h * .13, w * (i === 2 ? .4 : .68), Math.max(1.5, h * .035));
  if (gold && o.mark !== false) { ctx.fillStyle = GOLD.deep; ctx.beginPath(); ctx.roundRect(-w * .3, h * .14, w * .6, h * .12, h * .06); ctx.fill(); }   // the brake mark: a bar = LIMIT
  else { ctx.strokeStyle = rgba(PAPER.ink, .5); ctx.lineWidth = Math.max(1, w * .03); ctx.beginPath(); ctx.ellipse(-w * .18, h * .22, w * .1, w * .06, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(w * .18, h * .22, w * .1, w * .06, 0, 0, 7); ctx.stroke(); }
  ctx.restore();
  if (o.label) caps(ctx, o.label, x, y + h / 2 + 20, a, { size: Math.max(10, w * .13), align: 'center', col: INK.faint, spacing: .1 });
}

// ======================================================================= the urn (ballot box)
// urn(ctx, x, y, w, t, o): (x, y) = bottom centre. o { slot 0..1 (the slot's glow), a }. Returns { slot: [x0, y, x1] }
export function urn(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1, h = w * .72, top = w * .2, sl = o.slot ?? 0; if (a <= 0) return null;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .6); ctx.beginPath(); ctx.ellipse(x, y + 6, w * .62, 14, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, STEEL.shade], [.6, STEEL.base], [1, STEEL.lit]]); ctx.fillRect(x - w / 2, y - h, w, h);
  ctx.fillStyle = lin(ctx, 0, y - h - top, 0, y - h, [[0, STEEL.core], [1, STEEL.lit]]); ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w / 2 + top * .9, y - h - top); ctx.lineTo(x + w / 2 + top * .9, y - h - top); ctx.lineTo(x + w / 2, y - h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y - h); ctx.lineTo(x + w / 2 + top * .9, y - h - top); ctx.lineTo(x + w / 2 + top * .9, y - top); ctx.closePath(); ctx.fill();
  const s0 = [x - w * .28 + top * .45, y - h - top * .5], s1 = [x + w * .28 + top * .45, y - h - top * .5];
  ctx.strokeStyle = NIGHT.a; ctx.lineWidth = w * .035; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...s0); ctx.lineTo(...s1); ctx.stroke();
  if (sl > 0) { ctx.strokeStyle = rgba(GOLD.core, sl); ctx.lineWidth = w * .02; ctx.beginPath(); ctx.moveTo(...s0); ctx.lineTo(...s1); ctx.stroke(); halo(ctx, (s0[0] + s1[0]) / 2, s0[1], w * .7, .35 * sl, P.halo0, GOLD.core); }
  T(ctx, 'BALLOTS', x, y - h * .42, { size: Math.max(12, w * .075), weight: 600, col: STEEL.deep, align: 'center', spacing: .2 });
  ctx.restore();
  return { slot: [s0[0], s0[1], s1[0]] };
}

// ======================================================================= the Senate (institution: night blue + steel; the speaker in the gold light)
// senate(ctx, t, o): full frame. o { cam, speaker 0..1 (the senator at the lectern), a, board (fn(ctx) drawing on the tally board above, or null) }
// returns { lectern: [x0, y, x1] (top edge in screen coords), card: [x, y] (where the name card goes), board: [x, y, w, h] }
export const SENATE = { lx: 1180, ly: 640, lw: 230 };
export function senate(ctx, t, o = {}) {
  const c = o.cam || {}, a = o.a ?? 1, res = {};
  ctx.save(); ctx.globalAlpha *= a;
  view(ctx, c, .4, () => {   // back wall: tall pilasters, a dark gallery band
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, P.night0], [1, NIGHT.b]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    for (let i = -3; i < 14; i++) { const x = i * 170; ctx.fillStyle = rgba(STEEL.shade, .22); ctx.fillRect(x, 90, 34, 470); ctx.fillStyle = rgba(STEEL.base, .08); ctx.fillRect(x, 90, 8, 470); }
    ctx.fillStyle = NIGHT.a; ctx.fillRect(-W, 560, W * 3, 90);
    if (o.board) { const b = [1320, 140, 420, 230]; ctx.fillStyle = rgba(NIGHT.a, .95); ctx.fillRect(...b); ctx.strokeStyle = rgba(STEEL.base, .4); ctx.lineWidth = 2; ctx.strokeRect(...b); ctx.save(); ctx.translate(b[0], b[1]); o.board(ctx, b[2], b[3]); ctx.restore(); res.board = b; }
  });
  view(ctx, c, .7, () => {   // the curved rows of desks (arcs), dimly lit
    for (let r = 0; r < 4; r++) { const R = 520 + r * 130, cy = 1260 + r * 10;
      for (let k = 0; k < 13 + r * 3; k++) { const q = Math.PI * (1.2 + .6 * (k + .5) / (13 + r * 3)), x = 960 + Math.cos(q) * R * 1.55, y = cy + Math.sin(q) * R * .62;
        if (y > H + 40) continue; ctx.fillStyle = mixHex(NIGHT.b, STEEL.shade, .18 + r * .04); ctx.save(); ctx.translate(x, y); ctx.rotate(q + Math.PI / 2); ctx.fillRect(-46, -10, 92, 24); ctx.fillStyle = rgba(STEEL.lit, .12); ctx.fillRect(-46, -10, 92, 3); ctx.restore(); } }
  });
  view(ctx, c, 1, () => {   // the lectern in the gold light + the speaker
    const { lx, ly, lw } = SENATE, sp = o.speaker ?? 1;
    halo(ctx, lx, ly - 150, 420, .32, P.halo0, GOLD.core);
    if (sp > 0) { ctx.save(); ctx.globalAlpha *= sp; senator(ctx, lx + 10, ly + 70, 330, t); ctx.restore(); }
    ctx.fillStyle = lin(ctx, 0, ly, 0, ly + 260, [[0, mixHex(STEEL.shade, GOLD.shade, .35)], [1, NIGHT.a]]); ctx.beginPath(); ctx.moveTo(lx - lw / 2, ly); ctx.lineTo(lx + lw / 2, ly); ctx.lineTo(lx + lw / 2 - 20, ly + 260); ctx.lineTo(lx - lw / 2 + 20, ly + 260); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(lx - lw / 2 - 8, ly - 6, lw + 16, 8);
    ctx.strokeStyle = STEEL.deep; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(lx - 30, ly - 4); ctx.quadraticCurveTo(lx - 44, ly - 60, lx - 22, ly - 92); ctx.stroke();
    ctx.fillStyle = STEEL.deep; ctx.beginPath(); ctx.ellipse(lx - 20, ly - 96, 9, 13, .3, 0, 7); ctx.fill();
    res.lectern = [viewPt(c, 1, lx - lw / 2 - 8, ly - 6)[0], viewPt(c, 1, lx, ly - 6)[1], viewPt(c, 1, lx + lw / 2 + 8, ly - 6)[0]];
    res.card = viewPt(c, 1, 250, 420);
  });
  ctx.restore();
  return res;
}
// senator(): an older man's upright silhouette (long dark coat, light hair as a pale cap; no face, no caricature)
export function senator(ctx, x, y, h, t, o = {}) {
  person(ctx, x, y, h, { long: true, pose: o.pose || 'stand', armR: o.armR ?? [.55 + .08 * Math.sin(t * .9), 1.2], look: .05, light: -1, back: .55, ...o });
  ctx.save(); ctx.fillStyle = rgba('#dfe3ee', .55); ctx.beginPath(); ctx.ellipse(x - h * .006, y - h * .925, h * .058, h * .03, 0, Math.PI, 0); ctx.fill(); ctx.restore();
}

// ======================================================================= the week clock (Act 2): a ring of seven days 30 NOV – 6 DEC
// weekClock(ctx, t, o): o { x, y, r, day (float 0..6: the hand points at the centre of that segment), lit: [day indices] (segments lit),
//   levers: [{ day, u (0..1 rises), pull 0..1, col }], a, labels (true) }. Returns { hand: [x, y] (hand tip), seg(d) → [x, y] (segment centre) }
export const DAYS = [['MON', 'NOV 30'], ['TUE', 'DEC 1'], ['WED', 'DEC 2'], ['THU', 'DEC 3'], ['FRI', 'DEC 4'], ['SAT', 'DEC 5'], ['SUN', 'DEC 6']];
export function weekClock(ctx, t, o = {}) {
  const x = o.x ?? 960, y = o.y ?? 470, r = o.r ?? 300, a = o.a ?? 1, day = o.day ?? 0; if (a <= 0) return null;
  const q0 = -Math.PI / 2 - Math.PI / 7, segA = (d) => q0 + d * Math.PI * 2 / 7, seg = (d, rr = r * .78) => [x + Math.cos(segA(d) + Math.PI / 7) * rr, y + Math.sin(segA(d) + Math.PI / 7) * rr];
  ctx.save(); ctx.globalAlpha *= a;
  for (let d = 0; d < 7; d++) {
    const lit = (o.lit || []).includes(d) ? 1 : 0, cur = clamp(1 - Math.abs(day - d) * 1.6);
    ctx.fillStyle = lit || cur > 0 ? mixHex(NIGHT.c, GOLD.shade, .25 * lit + .5 * cur) : NIGHT.b;
    ctx.beginPath(); ctx.arc(x, y, r, segA(d) + .012, segA(d + 1) - .012); ctx.arc(x, y, r * .58, segA(d + 1) - .02, segA(d) + .02, true); ctx.closePath(); ctx.fill();
    if (cur > 0) { ctx.strokeStyle = rgba(GOLD.lit, .8 * cur); ctx.lineWidth = 3; ctx.stroke(); }
    if (o.labels !== false) { const [sx, sy] = seg(d); T(ctx, DAYS[d][0], sx, sy - 2, { size: r * .085, weight: 600, col: cur > .3 ? GOLD.core : INK.sub, align: 'center', spacing: .12 }); T(ctx, DAYS[d][1], sx, sy + r * .085, { size: r * .055, weight: 600, col: INK.faint, align: 'center', spacing: .1 }); }
  }
  // hand: from the centre to the current day's outer ring
  const hq = segA(day) + Math.PI / 7, hx = x + Math.cos(hq) * r * 1.04, hy = y + Math.sin(hq) * r * 1.04;
  ctx.strokeStyle = GOLD.core; ctx.lineWidth = Math.max(3, r * .018); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(hx, hy); ctx.stroke();
  ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, y, r * .045, 0, 7); ctx.fill();
  ctx.fillStyle = NIGHT.a; ctx.beginPath(); ctx.arc(x, y, r * .5, 0, 7); ctx.fill();
  ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, y, r * .035, 0, 7); ctx.fill();
  for (const L of o.levers || []) { if ((L.u ?? 1) <= 0) continue; const [lx, ly] = seg(L.day, r * 1.22); lever(ctx, lx, ly + r * .06, r * .16, t, { pull: L.pull ?? 0, col: L.col, a: rise(L.u ?? 1) }); }
  ctx.restore();
  return { hand: [hx, hy], seg, centre: [x, y] };
}

// ======================================================================= levers and bars (the film's signature: reaching for the brake)
// lever(ctx, x, y, s, t, o): a hand brake handle on a small base; (x, y) = pivot. s = handle length. o { pull 0..1 (forward → pulled back,
// use K.back for the landing), col (GOLD / CYAN / AMBER / STEEL object or hex), two (true: a second handle mirrored = both parties, o.pull2),
// a }. Returns { pivot, grip }
export function lever(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; const C = typeof o.col === 'object' ? o.col : o.col ? { core: o.col, lit: o.col, base: o.col, shade: mixHex(o.col, P.night0, .5) } : GOLD;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, 0, y, 0, y + s * .3, [[0, STEEL.shade], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x - s * .32, y + s * .02, s * .64, s * .2, s * .05); ctx.fill();
  const one = (pull, dir) => {
    const ang = -Math.PI / 2 + dir * lerp(-.55, .62, pull), gx = x + Math.cos(ang) * s, gy = y + Math.sin(ang) * s;
    ctx.strokeStyle = lin(ctx, x, y, gx, gy, [[0, C.shade], [1, C.base]]); ctx.lineWidth = s * .09; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(gx, gy); ctx.stroke();
    ctx.save(); ctx.translate(gx, gy); ctx.rotate(ang + Math.PI / 2); ctx.fillStyle = lin(ctx, -s * .14, 0, s * .14, 0, [[0, C.shade], [.5, C.lit], [1, C.base]]); ctx.beginPath(); ctx.roundRect(-s * .17, -s * .07, s * .34, s * .14, s * .07); ctx.fill(); ctx.restore();
    return [gx, gy];
  };
  const g = one(clamp(o.pull ?? 0), 1); if (o.two) one(clamp(o.pull2 ?? o.pull ?? 0), -1);
  ctx.fillStyle = C.lit; ctx.beginPath(); ctx.arc(x, y, s * .09, 0, 7); ctx.fill(); ctx.fillStyle = NIGHT.a; ctx.beginPath(); ctx.arc(x, y, s * .035, 0, 7); ctx.fill();
  ctx.restore();
  return { pivot: [x, y], grip: g };
}
// brakeBar(ctx, x0, x1, y, u, t, o): one long bar that drops from above (u 0..1, overshoot-settle) across lanes. o { col, a, label }
export function brakeBar(ctx, x0, x1, y, u, t, o = {}) {
  if (u <= 0) return; const e = B.back(clamp(u)), yy = lerp(y - 260, y, e), C = o.col || GOLD;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1);
  halo(ctx, (x0 + x1) / 2, yy, (x1 - x0) * .45, .14, P.halo0, GOLD.core);
  ctx.fillStyle = lin(ctx, 0, yy - 14, 0, yy + 14, [[0, C.lit], [.5, C.base], [1, C.shade]]); ctx.beginPath(); ctx.roundRect(x0, yy - 13, x1 - x0, 26, 13); ctx.fill();
  if (o.label) caps(ctx, o.label, (x0 + x1) / 2, yy - 34, span(u, .5, 1), { size: 22, align: 'center', col: GOLD.core });
  ctx.restore();
}
// lanes(ctx, t, o): three abstract race lanes (no podium, no map). o { x0, x1, y (centre lane), gap, pos: [u0, u1, u2] (0..1 along the lane),
// r (disc radius), brake: [0..1 per lane] (a lever beside the disc, pulled), a }. Returns [[x, y] per disc]
export function lanes(ctx, t, o = {}) {
  const x0 = o.x0 ?? 160, x1 = o.x1 ?? 1760, y = o.y ?? 470, gap = o.gap ?? 150, a = o.a ?? 1, r = o.r ?? 34, out = [];
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 3; i++) { const ly = y + (i - 1) * gap;
    ctx.strokeStyle = rgba(STEEL.base, .22); ctx.lineWidth = 2; ctx.setLineDash([18, 16]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.moveTo(x0, ly + gap / 2); ctx.lineTo(x1, ly + gap / 2); ctx.stroke(); ctx.setLineDash([]);
    if (i === 0) { ctx.strokeStyle = rgba(STEEL.base, .22); ctx.beginPath(); ctx.moveTo(x0, ly - gap / 2); ctx.lineTo(x1, ly - gap / 2); ctx.stroke(); }
    const px = lerp(x0 + r * 2, x1 - r * 2, clamp(o.pos?.[i] ?? .5)), py = ly + drift(t, 3, i * 3);
    ctx.fillStyle = lin(ctx, px - 220, 0, px, 0, [[0, rgba(CYAN.deep, 0)], [1, rgba(CYAN.body, .22)]]); ctx.fillRect(px - 220, py - r * .5, 220 - r, r);
    B.machine(ctx, px, py, r, t, { think: .3 });
    const br = o.brake?.[i]; if (br != null && br > -1) lever(ctx, px - r * 1.6, py + r * .9, r * 1.5, t, { pull: br, a: 1 });
    out.push([px, py]);
  }
  ctx.restore(); return out;
}

// ======================================================================= the three brakes (Act 3a): colour, sign, chapter card, counting bar (§13.12)
export const BRAKES = [
  { n: 1, name: 'Full stop', caps: 'PAUSE AND BAN', who: 'SENATE BILL S.5493 · SANDERS', C: AMBER, sign: 'dot' },
  { n: 2, name: 'A rising limit', caps: 'A LIMIT THAT RISES', who: 'OPENAI · VOLUNTARY', C: { core: CYAN.core, lit: '#c9f3ff', base: CYAN.body, shade: CYAN.deep, deep: '#06384a' }, sign: 'step' },
  { n: 3, name: 'Tests and a waiting period', caps: 'TESTS + WAITING', who: 'ANTHROPIC · BY LAW', C: STEEL, sign: 'tick' },
];
// brakeSign(ctx, i, x, y, s, u, o): the chapter's sign (● full stop · ⌐ step line · ☑ tick box), drawn in (u 0..1)
export function brakeSign(ctx, i, x, y, s, u = 1, o = {}) {
  if (u <= 0) return; const b = BRAKES[i], C = b.C, e = expoOut(clamp(u));
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y);
  if (b.sign === 'dot') { halo(ctx, 0, 0, s * 1.3 * e, .3, C.base, C.core); ctx.fillStyle = rad(ctx, -s * .15, -s * .15, s * .6, [[0, C.core], [.6, C.base], [1, C.shade]]); ctx.beginPath(); ctx.arc(0, 0, s * .42 * e, 0, 7); ctx.fill(); }
  else if (b.sign === 'step') { ctx.strokeStyle = C.base; ctx.lineWidth = s * .12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const pts = [[-.5, .4], [-.17, .4], [-.17, .05], [.17, .05], [.17, -.3], [.5, -.3]]; const n = pts.length - 1, k = e * n;
    ctx.beginPath(); ctx.moveTo(pts[0][0] * s, pts[0][1] * s); for (let j = 1; j <= Math.ceil(k); j++) { const f = Math.min(1, k - (j - 1)); ctx.lineTo(lerp(pts[j - 1][0], pts[j][0], f) * s, lerp(pts[j - 1][1], pts[j][1], f) * s); } ctx.stroke(); }
  else { ctx.strokeStyle = C.base; ctx.lineWidth = s * .08; ctx.beginPath(); ctx.roundRect(-s * .42, -s * .42, s * .84, s * .84, s * .1); ctx.stroke(); B.uiCheck(ctx, s * .04, s * .02, s * .62, C.core, span(u, .3, 1)); }
  ctx.restore();
}
// chapterCard(ctx, t, i, u, o): the BIG chapter card: "BRAKE n OF 3" (caps), the name (serif, huge), the sign, a rule in its colour.
// u 0..1 rises in; o.out 0..1 sinks it away (to the counting bar), o.who (small attribution line, default BRAKES[i].who)
export function chapterCard(ctx, t, i, u, o = {}) {
  const b = BRAKES[i], k = rise(clamp(u)) * (1 - expoOut(clamp(o.out ?? 0))), x = o.x ?? 960, y = o.y ?? 470; if (k <= 0) return;
  ctx.save(); ctx.globalAlpha *= k;
  ctx.fillStyle = rad(ctx, x, y, 900, [[0, rgba(b.C.shade, .32)], [1, rgba(b.C.shade, 0)]]); ctx.fillRect(x - 960, y - 540, 1920, 1080);
  brakeSign(ctx, i, x, y - 210, 150, span(u, .1, .8));
  caps(ctx, `BRAKE ${b.n} OF 3`, x, y - 60, span(u, .15, .7), { size: 30, align: 'center', col: b.C.lit, spacing: .3 });
  maskLine(ctx, [[b.name, 0]], x, y + 70, 120, rise(span(u, .25, 1)), { align: 'center', glow: true });
  ctx.fillStyle = b.C.base; ctx.fillRect(x - 160 * expoOut(span(u, .35, 1)), y + 104, 320 * expoOut(span(u, .35, 1)), 4);
  caps(ctx, o.who ?? b.who, x, y + 150, span(u, .45, 1), { size: 20, align: 'center', col: INK.sub });
  ctx.restore();
}
// chapterBar(ctx, t, cur, u, o): the counting bar top right (x 1380-1830, y 56): three segments with their signs; segments < cur done,
// segment cur active (its colour), the rest empty. u = presence 0..1. Keep it on screen during the whole of 4.06-4.21.
export function chapterBar(ctx, t, cur, u, o = {}) {
  if (u <= 0) return; const x0 = o.x ?? 1390, y = o.y ?? 66, w = 140, gap = 14;
  ctx.save(); ctx.globalAlpha *= rise(u);
  for (let i = 0; i < 3; i++) { const b = BRAKES[i], x = x0 + i * (w + gap), on = i < cur ? .55 : i === cur ? 1 : 0;
    ctx.fillStyle = on ? rgba(b.C.base, .25 + .45 * on) : rgba(STEEL.shade, .25); ctx.beginPath(); ctx.roundRect(x, y - 16, w, 32, 6); ctx.fill();
    if (i === cur) { ctx.strokeStyle = b.C.lit; ctx.lineWidth = 2; ctx.stroke(); }
    brakeSign(ctx, i, x + 22, y, 22, on ? 1 : .001 + .999 * (o.hint ?? 0), { a: on ? 1 : .35 });
    T(ctx, `BRAKE ${b.n}`, x + 42, y + 7, { size: 15, weight: 600, col: on ? P.cream : INK.faint, spacing: .14 }); }
  ctx.restore();
}

// ======================================================================= evidence plates (rebuilt, exact wording, no screenshots, no logos)
// post(ctx, t, o): a rebuilt social post: name, handle, date, text. o { x, y, w, u (rises), name, handle, date, via (small source line),
//   words: [[word, time, warm]] (the text appears as spoken) or text (+ o.textU), size, mark: [from, to] word indices highlighted gold, a }
// returns { h, x, y, w }
export function post(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null; const w = o.w ?? 860, size = o.size ?? 38, pad = 38;
  const toks = o.words || o.text.split(' ').map((s) => [s, -1, 0]);
  const lines = []; let cur = [], cw = 0; for (const tk of toks) { const ww = measure(tk[0] + ' ', size, true); if (cw + ww > w - pad * 2 && cur.length) { lines.push(cur); cur = []; cw = 0; } cur.push(tk); cw += ww; } if (cur.length) lines.push(cur);
  const h = 128 + lines.length * size * 1.28 + 54, e = expoOut(u), x = o.x ?? (W - w) / 2, y = (o.y ?? 200) + (1 - e) * 60;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(x, y); ctx.rotate(drift(t, .002, 7));
  ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(10, 16, w, h, 18); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, '#1d2a62'], [1, '#111a45']]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 18); ctx.fill();
  ctx.strokeStyle = rgba('#7f93d6', .45); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = rgba(STEEL.base, .35); ctx.beginPath(); ctx.arc(pad + 30, 64, 30, 0, 7); ctx.fill();   // avatar: a plain disc with the initials
  T(ctx, (o.name || '?').split(' ').map((s) => s[0]).join('').slice(0, 2).toUpperCase(), pad + 30, 72, { size: 22, weight: 600, col: P.cream, align: 'center' });
  T(ctx, o.name || '', pad + 76, 58, { size: 26, weight: 600, col: P.cream });
  T(ctx, [o.handle, o.date].filter(Boolean).join(' · '), pad + 76, 88, { size: 19, weight: 500, col: INK.sub, spacing: .04 });
  let idx = 0;
  lines.forEach((ln, li) => { let xx = pad; const yy = 152 + li * size * 1.28;
    for (const [wd, tw, warm] of ln) { const ww = measure(wd + ' ', size, true), k = tw < 0 ? (o.textU ?? 1) : span(t, tw - .08, tw + .3);
      if (o.mark && idx >= o.mark[0] && idx <= o.mark[1] && (o.markU ?? 1) > 0) { ctx.fillStyle = rgba(P.halo0, .26 * (o.markU ?? 1)); ctx.fillRect(xx - 4, yy - size * .82, ww + 2, size * 1.08); }
      if (k > 0) maskLine(ctx, [[wd, warm || 0]], xx, yy, size, rise(k), { glow: false }); xx += ww; idx++; } });
  if (o.via) caps(ctx, o.via, pad, h - 24, 1, { size: 15, col: INK.faint, spacing: .14 });
  ctx.restore();
  return { h, x, y, w };
}
// quote(ctx, t, o): a quote card in the original wording + who + date + source. Thin wrapper over base quoteCard with a gold rule.
export function quote(ctx, t, o) { const u = clamp(o.u ?? 1); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; B.quoteCard(ctx, t, { ...o, u: 1 }); ctx.restore(); }
// titlePlate(ctx, t, o): a rebuilt video title (no platform logo): a dark 16:9 frame with a soft light inside, the title below, a small line
export function titlePlate(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const w = o.w ?? 720, h = w * 9 / 16, x = o.x ?? (W - w) / 2, y = o.y ?? 160, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5); ctx.translate(0, (1 - e) * 50);
  ctx.fillStyle = rad(ctx, x + w * .5, y + h * .45, w * .7, [[0, '#2a3a7c'], [1, '#0d1540']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.base, .35); ctx.lineWidth = 2; ctx.stroke();
  senator(ctx, x + w * .5, y + h * 1.02, h * .9, t, { armR: [.3, .3] });
  for (const [ln, i] of wrap(o.title, o.size ?? 52, w * 1.3).map((l, i) => [l, i])) T(ctx, ln, x, y + h + 70 + i * (o.size ?? 52) * 1.15, { size: o.size ?? 52, serif: true, col: P.cream });
  if (o.sub) caps(ctx, o.sub, x, y + h + 70 + wrap(o.title, o.size ?? 52, w * 1.3).length * (o.size ?? 52) * 1.15, 1, { size: 18 });
  ctx.restore();
  return { x, y, w, h };
}
// labPlate(ctx, name, x, y, u, o): a lab's name in type only (no logo), on a thin steel plate; o { col, w, a }
export function labPlate(ctx, name, x, y, u, o = {}) {
  if (u <= 0) return; const k = rise(u), w = o.w ?? capsW(name, 26, .2) + 60;
  ctx.save(); ctx.globalAlpha *= k * (o.a ?? 1); ctx.translate(0, (1 - k) * 20);
  ctx.fillStyle = rgba(NIGHT.d, .9); ctx.beginPath(); ctx.roundRect(x - w / 2, y - 26, w, 52, 8); ctx.fill(); ctx.strokeStyle = rgba(o.col || CYAN.body, .55); ctx.lineWidth = 1.5; ctx.stroke();
  T(ctx, name, x, y + 9, { size: 26, weight: 600, col: P.cream, align: 'center', spacing: .2 }); ctx.restore();
}

// ======================================================================= locator (where in America): a state outline + gold dot
// outlines in (lon, lat), simplified; projected with cos(lat) and fitted to s px height
const STATES = {
  OH: [[-84.82, 41.70], [-83.45, 41.73], [-82.7, 41.48], [-81.6, 41.5], [-80.52, 41.98], [-80.52, 40.64], [-80.62, 40.3], [-80.8, 39.9], [-81.2, 39.4], [-81.7, 39.2], [-82.0, 38.9], [-82.6, 38.4], [-82.8, 38.75], [-83.3, 38.62], [-83.7, 38.64], [-84.3, 38.98], [-84.82, 39.1]],
  AR: [[-94.62, 36.5], [-90.15, 36.5], [-90.1, 36.0], [-89.7, 36.0], [-90.0, 35.4], [-90.3, 35.0], [-90.6, 34.5], [-91.0, 33.9], [-91.2, 33.4], [-91.17, 33.0], [-94.04, 33.02], [-94.04, 33.55], [-94.48, 33.64], [-94.43, 35.4]],
  MO: [[-95.77, 40.58], [-91.73, 40.61], [-91.4, 40.4], [-91.1, 39.9], [-90.7, 39.3], [-90.2, 38.9], [-90.3, 38.5], [-89.7, 37.8], [-89.5, 37.3], [-89.1, 36.95], [-89.5, 36.5], [-89.7, 36.0], [-90.37, 36.0], [-90.15, 36.5], [-94.62, 36.5], [-94.62, 39.1], [-95.0, 39.5], [-95.3, 40.0]],
  NY: [[-79.76, 42.0], [-79.76, 42.27], [-78.9, 42.9], [-79.0, 43.3], [-77.5, 43.25], [-76.2, 43.5], [-76.3, 44.2], [-75.3, 44.85], [-74.7, 45.0], [-73.35, 45.0], [-73.4, 44.0], [-73.25, 42.75], [-73.5, 42.05], [-73.5, 41.1], [-73.7, 40.6], [-72.0, 40.95], [-71.86, 41.07], [-73.0, 40.95], [-74.0, 40.75], [-74.7, 41.35], [-75.1, 41.8], [-75.36, 42.0]],
};
export const PLACES = { TRENTON: ['OH', -84.46, 39.48, 'TRENTON, OHIO'], PIQUA: ['OH', -84.24, 40.14, 'PIQUA, OHIO'], CLARKSVILLE: ['AR', -93.48, 35.47, 'CLARKSVILLE, ARKANSAS'], MISSOURI: ['MO', -92.3, 38.6, 'MISSOURI'], NEWYORK: ['NY', -75.5, 42.9, 'NEW YORK'] };
// locator(ctx, t, place, o): o { x, y (centre), s (height px), u (outline draws, the dot drops, the label rises), sub (2nd label line), a }
// returns { dot: [x, y] }
export function locator(ctx, t, place, o = {}) {
  const [st, plon, plat, label] = PLACES[place], pts = STATES[st], u = clamp(o.u ?? 1), a = o.a ?? 1, s = o.s ?? 420, x = o.x ?? 960, y = o.y ?? 450;
  const lat0 = pts.reduce((m, p) => m + p[1], 0) / pts.length, cs = Math.cos(lat0 * Math.PI / 180), xs = pts.map((p) => p[0] * cs), ys = pts.map((p) => -p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys), k = s / (maxY - minY), cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  const pj = (lon, lat) => [x + (lon * cs - cx) * k, y + (-lat - cy) * k];
  if (u <= 0 || a <= 0) return { dot: pj(plon, plat) };
  ctx.save(); ctx.globalAlpha *= a;
  const path = new Path2D(); pts.forEach((p, i) => { const q = pj(...p); i ? path.lineTo(...q) : path.moveTo(...q); }); path.closePath();
  ctx.fillStyle = rgba(NIGHT.d, .9 * span(u, .2, .7)); ctx.fill(path);
  ctx.save(); ctx.strokeStyle = rgba(STEEL.base, .7); ctx.lineWidth = 2.5; ctx.setLineDash([4000]); ctx.lineDashOffset = 4000 * (1 - sineIO(span(u, 0, .6))); ctx.stroke(path); ctx.restore();
  const d = pj(plon, plat), du_ = span(u, .5, .85);
  if (du_ > 0) { halo(ctx, d[0], d[1], 90 * du_, .45, P.halo0, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(d[0], d[1] - (1 - B.back(du_)) * 40, 11, 0, 7); ctx.fill(); }
  const lu = span(u, .6, 1); if (lu > 0) { caps(ctx, label, d[0] + 30, d[1] + 8, lu, { size: o.size ?? 26, col: P.cream, spacing: .2 }); if (o.sub) caps(ctx, o.sub, d[0] + 30, d[1] + 40, lu, { size: 18, col: INK.sub }); }
  ctx.restore();
  return { dot: d };
}

// ======================================================================= institution fronts (flat; no flags, no seals)
// front(ctx, x, y, w, kind, t, o): (x, y) bottom centre. kind 'court' | 'white' (White House portico) | 'capitol' (dome) | 'cityhall'.
// o { a, lit 0..1 (windows / door light), label (caps below) }. Returns { door: [x, y] }
export function front(ctx, x, y, w, kind, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; const lit = o.lit ?? .6, h = w * (kind === 'capitol' ? .42 : .5), C = STEEL;
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x, y - h * .5, w * .8, .12 * lit, P.halo0, GOLD.core);
  const body = (bx, bw, bh) => { ctx.fillStyle = lin(ctx, bx, 0, bx + bw, 0, [[0, C.shade], [.55, C.base], [1, C.lit]]); ctx.fillRect(bx, y - bh, bw, bh); };
  if (kind === 'white' || kind === 'capitol') { body(x - w / 2, w * .32, h * .62); body(x + w / 2 - w * .32, w * .32, h * .62);
    ctx.fillStyle = rgba(NIGHT.a, .7); for (let i = 0; i < 4; i++) { ctx.fillRect(x - w / 2 + w * (.03 + i * .07), y - h * .48, w * .035, h * .2); ctx.fillRect(x + w / 2 - w * (.065 + i * .07), y - h * .48, w * .035, h * .2); } }
  const cw = kind === 'cityhall' ? w * .7 : w * .38;
  body(x - cw / 2, cw, h * .78);
  const nc = kind === 'cityhall' ? 0 : 6;
  for (let i = 0; i < nc; i++) { const cx = x - cw / 2 + cw * (.08 + i * .84 / (nc - 1)); ctx.fillStyle = C.core; ctx.fillRect(cx - cw * .025, y - h * .72, cw * .05, h * .72); ctx.fillStyle = rgba(C.shade, .6); ctx.fillRect(cx + cw * .01, y - h * .72, cw * .015, h * .72); }
  ctx.fillStyle = C.lit; ctx.beginPath(); ctx.moveTo(x - cw / 2 - 10, y - h * .78); ctx.lineTo(x, y - h * (kind === 'court' ? 1.02 : .95)); ctx.lineTo(x + cw / 2 + 10, y - h * .78); ctx.closePath(); ctx.fill();
  if (kind === 'capitol') { ctx.fillStyle = lin(ctx, x - w * .14, 0, x + w * .14, 0, [[0, C.shade], [.6, C.lit], [1, C.base]]); ctx.fillRect(x - w * .1, y - h * 1.2, w * .2, h * .25); ctx.beginPath(); ctx.arc(x, y - h * 1.2, w * .1, Math.PI, 0); ctx.fill(); ctx.fillRect(x - 4, y - h * 1.2 - w * .1 - 30, 8, 30); }
  if (kind === 'cityhall') { for (let i = 0; i < 4; i++) { ctx.fillStyle = mixHex(NIGHT.b, GOLD.lit, lit * (.7 + .3 * Math.sin(t * .6 + i))); ctx.fillRect(x - cw * .4 + i * cw * .22, y - h * .6, cw * .1, h * .18); } }
  const dw = cw * .16, dh = h * .36; ctx.fillStyle = mixHex(NIGHT.a, GOLD.lit, lit); ctx.fillRect(x - dw / 2, y - dh, dw, dh);
  if (o.label) caps(ctx, o.label, x, y + 40, 1, { size: 22, align: 'center', col: INK.sub });
  ctx.restore();
  return { door: [x, y - dh / 2] };
}

// ======================================================================= figures (upright; REGELN §13.14)
// you(): the yellow coat, upright by default; others(): a group of upright silhouettes (seeded heights, small sway)
export const you = (ctx, x, y, h, o = {}) => du(ctx, x, y, h, { pose: 'stand', look: .15, light: 1, back: .4, ...o });
export function others(ctx, t, x, y, n, h, o = {}) {
  const r = prng(o.seed ?? 5), gap = o.gap ?? h * .42;
  for (let i = 0; i < n; i++) { const hh = h * (.9 + r() * .16), xx = x + (i - (n - 1) / 2) * gap + (r() - .5) * gap * .3; person(ctx, xx, y + (r() - .5) * 6, hh, { pose: o.pose || 'stand', dir: r() < .5 ? 1 : -1, long: r() < .4, look: .1, light: 1, armR: o.armR, ...(o.each ? o.each(i) : {}) }); }
}
// clipboard(): a resident's clipboard with signature lines (u 0..1 = how many lines signed)
export function clipboard(ctx, x, y, s, u, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.08 + drift(t, .02, x));
  ctx.fillStyle = STEEL.shade; ctx.fillRect(-s * .4, -s * .55, s * .8, s * 1.1); paper(ctx, -s * .34, -s * .46, s * .68, s * .96, 1);
  ctx.strokeStyle = PAPER.ink; ctx.lineWidth = Math.max(1, s * .02); for (let i = 0; i < 6; i++) { const k = span(u, i / 6, (i + 1) / 6); if (k <= 0) break; ctx.beginPath(); const y0 = -s * .3 + i * s * .13; ctx.moveTo(-s * .26, y0); for (let j = 0; j <= 10 * k; j++) ctx.lineTo(-s * .26 + j * s * .045, y0 + Math.sin(j * 1.9 + i) * s * .025); ctx.stroke(); }
  ctx.fillStyle = STEEL.base; ctx.fillRect(-s * .12, -s * .6, s * .24, s * .1);
  ctx.restore();
}

// ======================================================================= the report (seam c04 → c05: both sides draw report(ctx, t, REPORT0))
// report(ctx, t, o): a bound report on the night ground, lit from above. o { x, y (centre), w, h, open 0..1 (the cover swings left, the first
// page shows), title, org, date (cover type; empty = a plain closed cover with a ? stamp left to the caller), u (rises in), a }
// returns { page: [x, y, w, h] } (the first page's rect once open, to draw on)
export const REPORT0 = { x: 960, y: 470, w: 380, h: 500 };
export function report(ctx, t, o = {}) {
  const x = o.x ?? REPORT0.x, y = o.y ?? REPORT0.y, w = o.w ?? REPORT0.w, h = o.h ?? REPORT0.h, u = clamp(o.u ?? 1), op = clamp(o.open ?? 0), a = o.a ?? 1;
  if (u <= 0 || a <= 0) return { page: [x - w / 2, y - h / 2, w, h] };
  const e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * a; ctx.translate(x, y + (1 - e) * 70 + drift(t, 1.2, 7)); ctx.rotate(drift(t, .003, 8));
  halo(ctx, 0, -h * .1, w * 1.2, .35, P.halo0, GOLD.lit);
  ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(-w / 2 + 14, -h / 2 + 18, w, h, 6); ctx.fill();
  paper(ctx, -w / 2, -h / 2, w, h, .8);   // the pages under the cover
  for (let i = 0; i < 9; i++) { ctx.fillStyle = rgba(PAPER.ink, .18 * span(op, .4, 1)); ctx.fillRect(-w / 2 + 40, -h / 2 + 150 + i * 30, (w - 80) * (i % 3 === 2 ? .6 : 1), 6); }
  const cw = w * Math.cos(Math.PI * sineIO(op));   // the cover: swings round its left edge (flat, scaleX through 0)
  if (Math.abs(cw) > 1) {
    ctx.save(); ctx.translate(-w / 2, 0); ctx.scale(cw / w, 1);
    ctx.fillStyle = lin(ctx, 0, -h / 2, w, h / 2, [[0, NIGHT.edge], [1, NIGHT.c]]); ctx.beginPath(); ctx.roundRect(0, -h / 2, w, h, 6); ctx.fill();
    if (cw > 0) {
      ctx.fillStyle = GOLD.base; ctx.fillRect(36, -h / 2 + 46, 70, 4);
      if (o.org) T(ctx, o.org, 36, -h / 2 + 90, { size: 20, weight: 600, col: STEEL.lit, spacing: .18 });
      if (o.title) wrap(o.title, 36, w - 72, true, 500).forEach((ln, i) => T(ctx, ln, 36, -h / 2 + 160 + i * 44, { size: 36, serif: true, weight: 500, col: P.cream }));
      if (o.date) T(ctx, o.date, 36, h / 2 - 44, { size: 18, weight: 600, col: INK.sub, spacing: .18 });
    }
    ctx.restore();
  }
  ctx.restore();
  return { page: [x - w / 2, y - h / 2, w, h] };
}
