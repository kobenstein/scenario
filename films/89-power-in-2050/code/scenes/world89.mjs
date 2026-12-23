// Film 89 · the shared worlds of the film (every chunk draws its shots with these):
//   leitbild()   THE GOOD CITY 2050 (thumbnail A): orb over the white domed city, the crowd from behind, the child in the yellow coat, title
//   street()     the good street at eye level: white houses with doors, cypresses, neighbours, machine discs at work, gold threads + coins
//   towerStage() THE CLOCK OF THE FILM: the golden tower of power (thumbnail C) on three ropes WORK · VOTE · TAXES held by the many
//   today()      the street of today (dusk blue, workshops and offices) · plate() the night ground of every explainer
// All take a camera c = { x, y, z, fx, fy } (lib/f95_kit view(): planes at depth d move and zoom less). Pure functions of t.
import * as K from '../lib/f89_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, drift, prng, view, viewPt, GOLD, CYAN, STEEL, NIGHT, INK, caps, lab, T, big, person, du, halo } = K;

// screen point → point in the plane at depth d (inverse of viewPt)
export const toPlane = (c, d, p) => { const z = Math.pow(c.z ?? 1, d), fx = c.fx ?? W / 2, fy = c.fy ?? H / 2; return [(p[0] - fx) / z + fx + (c.x ?? 0) * d, (p[1] - fy) / z + fy + (c.y ?? 0) * d]; };
export const cam0 = (t) => ({ x: drift(t, 6, 1), y: drift(t, 3, 4), z: 1 });
// camera keyframes: camAt(t, v0, [[t0, dur, {x, y, z}, ease], …]) (lib/f102_parts chain) plus the slow drift
export const camAt = (t, v0, keys) => { const v = Q.chain(t, { x: 0, y: 0, z: 1, fx: W / 2, fy: H / 2, ...v0 }, keys); v.x += drift(t, 5, 1); v.y += drift(t, 3, 4); return v; };
// a word label on the key word: rises at t0, holds; 'big' serif or caps; o { size, col, caps, warm, align }
export function word(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return;
  if (o.caps) { caps(ctx, s, x, y, u, { size: o.size ?? 30, col: o.col || GOLD.lit, align: o.align ?? 'center', spacing: o.spacing ?? .22 }); return; }
  big(ctx, [[s, o.warm ?? .55]], x, y, o.size ?? 84, u, { align: o.align ?? 'center' });
}
// a soft dark backing behind type over a busy picture
export function backing(ctx, x, y, w, h, u) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u) * .62; ctx.fillStyle = K.rad(ctx, x, y, w * .62, [[0, rgba('#070b26', .9)], [.65, rgba('#070b26', .5)], [1, rgba('#070b26', 0)]]); ctx.translate(x, y); ctx.scale(1, h / w); ctx.translate(-x, -y); ctx.fillRect(x - w * .62, y - w * .62, w * 1.24, w * 1.24); ctx.restore(); }

// ======================================================================= THE GOOD CITY (thumbnail A)
export const ORB = { x: 960, y: 352, r: 158 };
// o { cam, dawn, cold, orb {x, y, r, lit, rings}, rays 0..1, lift 0..1 (hands up), child 0..1 (lift of the child), title 0..1, titleOut 0..1,
//   tower 0..1 (the tower rises behind the city), towerCold, dim 0..1 (the crowd sinks into shadow), gate (fn drawn over the city plane) }
export function leitbild(ctx, t, o = {}) {
  const c = o.cam || cam0(t), dawn = o.dawn ?? .32, cold = o.cold ?? 0, ob = { ...ORB, ...(o.orb || {}) };
  K.sky89(ctx, t, { dawn, cold, cam: c, seed: 89, n: 150 });
  if ((o.tower ?? 0) > 0) view(ctx, c, .28, () => { const k = expoOut(clamp(o.tower)); ctx.save(); ctx.globalAlpha *= clamp(o.tower * 2.5); K.tower(ctx, 1490, 690 + (1 - k) * 560, 600, t, { w: 150, cold: o.towerCold ?? 0, beam: .7, owners: span(o.tower, .6, 1), turn: o.turn ?? 0, fh: 34 }); ctx.restore(); });
  view(ctx, c, .22, () => K.orb(ctx, ob.x, ob.y, ob.r, t, { lit: ob.lit ?? 1, rings: ob.rings ?? 1, ringR: 1.3, ry: [.96, .3], tilt: -.22, beam: 700, cold }));
  view(ctx, c, .42, () => {
    for (const [x0, x1, seed] of [[-260, 2180, 4]]) K.cityRow(ctx, t, { yb: 662, seed, hMin: 46, hMax: 150, wMin: 70, wMax: 170, lit: .75 * (1 - cold * .7), cyp: .3, x0, x1, rim: GOLD.lit, keep: [700, 1220] });
    K.domeHouse(ctx, 960, 700, 300, 128, t, { dome: .7, domeH: .62, door: 1, lit: 1 - cold * .6, seed: 77, rows: 1, cols: 4 });
  });
  view(ctx, c, .5, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(960, 742); ctx.scale(1, .13); ctx.fillStyle = K.rad(ctx, 0, 0, 640, [[0, rgba(GOLD.lit, .55 * (1 - cold))], [.5, rgba(GOLD.base, .18 * (1 - cold))], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(-640, -640, 1280, 1280); ctx.restore(); });
  view(ctx, c, .62, () => { K.cityRow(ctx, t, { yb: 744, seed: 9, hMin: 90, hMax: 230, wMin: 100, wMax: 230, lit: 1 - cold * .7, cyp: .38, x0: -300, x1: 2220, rim: GOLD.lit, keep: [660, 1260] }); });
  if (o.gate) view(ctx, c, .75, () => o.gate(ctx));
  const dim = o.dim ?? 0, lift = o.lift ?? 1, hands = [];
  ctx.save(); if (dim > 0) ctx.globalAlpha *= 1 - .45 * dim;
  view(ctx, c, .85, () => { for (const p of K.crowdBack(ctx, t, { y: 1118, n: 21, h: 320, x0: -60, x1: W + 60, lift: lift * .95, seed: 41, share: .7 })) hands.push(viewPt(c, .85, ...p)); });
  view(ctx, c, 1, () => { for (const p of K.crowdBack(ctx, t, { y: 1236, n: 15, h: 410, x0: -80, x1: W + 80, lift, seed: 23, share: .8, child: { x: 960, y: 1150, h: 300, lift: o.child ?? lift } })) hands.push(viewPt(c, 1, ...p)); });
  ctx.restore();
  if (dim > 0) { ctx.fillStyle = rgba('#03051a', .5 * dim); ctx.fillRect(-W, 700, W * 3, H); }
  const ru = o.rays ?? 0;
  if (ru > 0) { const [sx, sy] = viewPt(c, .22, ob.x, ob.y); ctx.save(); ctx.globalCompositeOperation = 'lighter';
    hands.forEach(([hx, hy], i) => { const k = expoOut(clamp(ru * 1.5 - (i % 9) / 9 * .5)); if (k <= 0) return; const ex = lerp(sx, hx, k), ey = lerp(sy + ob.r * .6, hy, k);
      ctx.strokeStyle = K.lin(ctx, sx, sy, ex, ey, [[0, rgba(GOLD.core, .55)], [1, rgba(GOLD.lit, .3)]]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, sy + ob.r * .6); ctx.lineTo(ex, ey); ctx.stroke();
      if (k > .97) { ctx.fillStyle = K.rad(ctx, hx, hy, 30, [[0, rgba(GOLD.core, .7)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(hx - 30, hy - 30, 60, 60); } });
    ctx.restore(); }
  const tu = (o.title ?? 0) * (1 - (o.titleOut ?? 0)); if (tu > 0) K.thumbTitle(ctx, tu);
  return { hands, orb: viewPt(c, .22, ob.x, ob.y) };
}

// ======================================================================= THE GOOD STREET (eye level)
// the street's houses (x centre, width, height, dome); index 2 = YOUR house (its door opens)
export const HOUSES = [[210, 300, 300, .7], [575, 290, 250, 0], [950, 330, 360, .78], [1330, 290, 270, 0], [1700, 320, 330, .7]];
export const STREET_Y = 772;
// o { cam, dawn, orb {x, y, r}, mach 0..1 (machine discs at work), threads 0..1, coins 0..1, door 0..1, step 0..1 (you step out),
//   people 0..1 (neighbours), cold, lightsOff, dim }
export function street(ctx, t, o = {}) {
  const c = o.cam || cam0(t), dawn = o.dawn ?? .55, cold = o.cold ?? 0, ob = { x: 1420, y: 236, r: 92, ...(o.orb || {}) };
  K.sky89(ctx, t, { dawn, cold, cam: c, stars: .45, seed: 12, n: 90 });
  view(ctx, c, .2, () => K.orb(ctx, ob.x, ob.y, ob.r, t, { lit: 1, rings: 1, ringR: 1.45, tilt: -.25, cold }));
  view(ctx, c, .45, () => { ctx.save(); ctx.globalAlpha *= .8; K.cityRow(ctx, t, { yb: 590, seed: 15, hMin: 40, hMax: 120, wMin: 60, wMax: 140, lit: .6, cyp: .35, x0: -300, x1: W + 300 }); ctx.restore(); });
  const wins = [];
  view(ctx, c, .8, () => {
    // pavement
    ctx.fillStyle = K.lin(ctx, 0, STREET_Y, 0, H + 200, [[0, mixHex('#9aa0cf', '#6e7096', cold)], [.25, mixHex('#5d6699', '#3b3f5e', cold)], [1, '#1b2150']]); ctx.fillRect(-W, STREET_Y, W * 3, H);
    ctx.strokeStyle = rgba('#d4d8ef', .18); ctx.lineWidth = 2; for (let i = -12; i <= 12; i++) { ctx.beginPath(); ctx.moveTo(960 + i * 60, STREET_Y); ctx.lineTo(960 + i * 260, H + 200); ctx.stroke(); }
    const r = prng(8);
    HOUSES.forEach(([x, w, h, dome], i) => {
      if (i) K.cypress(ctx, x - w / 2 - 34, STREET_Y + 2, 190 + r() * 90, { t, col: '#0d1a4a', rim: GOLD.lit });
      K.domeHouse(ctx, x, STREET_Y, w, h, t, { dome, domeH: .8, door: i === 2 ? Math.max(1e-3, o.door ?? 0) : 1e-3, lit: 1 - cold * .7, seed: 300 + i, rows: 2, cols: 3, spire: i === 4 });
      for (let j = 0; j < 3; j++) wins.push([x - w / 2 + (j + .5) * w / 3, STREET_Y - h + h / 4]);
    });
    // your door: the arch opens to warm light (o.door), you step out (o.step)
    const [hx, , hh] = [HOUSES[2][0], 0, HOUSES[2][2]], dw = 46, dh = 74;
    const du_ = clamp(o.door ?? 0);
    if (du_ > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, hx, STREET_Y - 30, 130, [[0, rgba(GOLD.lit, .5 * du_)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(hx - 130, STREET_Y - 160, 260, 200); ctx.restore(); }
    // a bench with a sitting neighbour, a lamp post
    ctx.fillStyle = '#20295e'; ctx.fillRect(1480, STREET_Y + 34, 150, 10); ctx.fillRect(1490, STREET_Y + 44, 8, 26); ctx.fillRect(1612, STREET_Y + 44, 8, 26);
    person(ctx, 1540, STREET_Y + 68, 118, { pose: 'sit', dir: -1, look: .3 + .1 * Math.sin(t * .4), rim: GOLD.lit, light: -1 });
    const pu = o.people ?? 1;
    if (pu > 0) { ctx.save(); ctx.globalAlpha *= clamp(pu * 2);
      for (const [x0, v, h, ph, dir] of [[300, 22, 150, 0, 1], [1220, -18, 156, 2, -1], [700, 14, 140, 4, 1]]) { const x = x0 + v * (t % 60) * .5 % 600; person(ctx, x, STREET_Y + 92, h, { walk: t * 2.6 + ph, dir, rim: GOLD.lit, light: dir, long: ph > 1 }); }
      ctx.restore(); }
    const st = clamp(o.step ?? 0);
    if (st > 0) { const x = hx + 10 + st * 70; du(ctx, x, STREET_Y + 60 + st * 30, 150 + st * 16, { walk: st > .2 ? t * 2.4 : null, dir: 1, look: .35, hood: false, light: 1 }); }
    // machine discs at work (calm cyan discs, never robots): a cart of crates, a garden, a crane on a roof
    const mu = o.mach ?? 0;
    if (mu > 0) { ctx.save(); ctx.globalAlpha *= clamp(mu * 2);
      const cx = -200 + ((t * 70) % (W + 600)); K.machine(ctx, cx, STREET_Y - 40, 20, t, { pupil: false });
      ctx.fillStyle = '#8a6a3a'; for (let k = 0; k < 3; k++) { ctx.fillRect(cx - 120 + k * 34, STREET_Y - 30 - (k === 1 ? 26 : 0), 30, 26); } ctx.fillStyle = '#c99a52'; ctx.fillRect(cx - 124, STREET_Y - 6, 110, 6);
      K.machine(ctx, 390, STREET_Y - 130 + 8 * Math.sin(t * 1.3), 16, t, { pupil: false }); ctx.fillStyle = '#2f6a4a'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(330 + k * 40, STREET_Y - 8, 18, Math.PI, 0); ctx.fill(); }
      const rx = 1330, ry = STREET_Y - 270 - 40; K.machine(ctx, rx + 40 * Math.sin(t * .5), ry, 16, t, { pupil: false });
      ctx.strokeStyle = rgba(CYAN.body, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rx + 40 * Math.sin(t * .5), ry + 16); ctx.lineTo(rx + 40 * Math.sin(t * .5), ry + 90 + 20 * Math.sin(t * .8)); ctx.stroke();
      ctx.restore(); }
  });
  // gold threads: machines → orb → every window; coins of light drop into the windows
  const th = o.threads ?? 0, [sx, sy] = viewPt(c, .2, ob.x, ob.y);
  if (th > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter';
    wins.forEach(([wx, wy], i) => { const [px, py] = viewPt(c, .8, wx, wy), k = expoOut(clamp(th * 1.6 - i / wins.length * .6)); if (k <= 0) return; const ex = lerp(sx, px, k), ey = lerp(sy, py, k), mx = (sx + ex) / 2, my = Math.min(sy, ey) - 60;
      ctx.strokeStyle = rgba(GOLD.lit, .38); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
      const cu = o.coins ?? 0; if (cu > 0 && k > .98) { const ph = ((t * .55 + i * .173) % 1), q = 1 - ph, bx = q * q * sx + 2 * q * ph * mx + ph * ph * px, by = q * q * sy + 2 * q * ph * my + ph * ph * py;
        ctx.fillStyle = K.rad(ctx, bx, by, 14, [[0, rgba(GOLD.core, .95 * cu)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(bx - 14, by - 14, 28, 28);
        if (ph > .9) { ctx.fillStyle = K.rad(ctx, px, py, 34, [[0, rgba(GOLD.core, .6 * cu * (ph - .9) * 10)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(px - 34, py - 34, 68, 68); } } });
    ctx.restore(); }
  return { orb: [sx, sy], door: viewPt(c, .8, HOUSES[2][0], STREET_Y - 40) };
}

// ======================================================================= THE TOWER AND ITS THREE ROPES (the clock of the film)
export const TW = { x: 960, yb: 798, h: 610, w: 176 };
export const ROPES = {   // anchor (height share on the shaft, side) → foot on the ground (held by the many)
  WORK: { k: .86, side: -1, foot: [196, 846], tag: .5, sag: 64 },
  VOTE: { k: .56, side: 1, foot: [1268, 856], tag: .46, sag: 26 },
  TAXES: { k: .74, side: 1, foot: [1726, 846], tag: .56, sag: 70 },
};
// o { cam, cold 0..1, dim 0..1 (crowd in shadow), turn (owners turn away), lean (owners lean), sway (rad), towerY (sink), towerA,
//   ropes: { WORK: { u, lit, fray, at, snap, slack, tag, let (holders let go), mach (anchor rolls in) , cross }, … }, holders 0..1,
//   fuse 0..1 (burns along WORK from the top), arrows 0..1, coins 0..1 (climb TAXES), ballot 0..1 (climbs VOTE), papers [[u, title]],
//   qmark 0..1, kind 0..1 + kindX (the KIND? tag crossed), crowd 0..1 (a band of the many along the horizon), city 0..1 }
export function towerStage(ctx, t, o = {}) {
  const c = o.cam || cam0(t), cold = o.cold ?? 0, dim = o.dim ?? 0, R = o.ropes || {};
  K.sky89(ctx, t, { cold: .2 + cold * .7, cam: c, n: 150, seed: 8 });
  view(ctx, c, .3, () => { ctx.save(); ctx.globalAlpha *= (.6 - .3 * cold) * (o.city ?? 1); K.cityRow(ctx, t, { yb: 800, seed: 31, hMin: 30, hMax: 96, wMin: 50, wMax: 120, lit: .55 * (1 - cold), cyp: .3, x0: -400, x1: W + 400 }); ctx.restore(); });
  const out = { ropes: {} };
  view(ctx, c, 1, () => {
    ctx.fillStyle = K.lin(ctx, 0, 796, 0, H + 120, [[0, mixHex('#1a2462', '#1b2036', cold)], [.3, mixHex('#111a4c', '#11152a', cold)], [1, '#070b24']]); ctx.fillRect(-W, 796, W * 3, H * 2);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(TW.x, TW.yb + 6); ctx.scale(1, .16); ctx.fillStyle = K.rad(ctx, 0, 0, 520, [[0, rgba(mixHex(GOLD.lit, STEEL.lit, cold), .5)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(-520, -520, 1040, 1040); ctx.restore();
    // the many along the horizon (a band of small figures)
    if ((o.crowd ?? 1) > 0) { ctx.save(); ctx.globalAlpha *= (o.crowd ?? 1) * (1 - .55 * dim); const r = prng(55); for (let i = 0; i < 44; i++) { const x = -60 + i * 46 + r() * 20; if (Math.abs(x - TW.x) < 150) continue; person(ctx, x, 868 + r() * 10, 54 + r() * 14, { dir: x < TW.x ? 1 : -1, back: .8, look: .5, rim: GOLD.lit, light: x < TW.x ? 1 : -1 }); } ctx.restore(); }
    const ty = o.towerY ?? 0;
    ctx.save(); ctx.globalAlpha *= o.towerA ?? 1;
    const tw = K.tower(ctx, TW.x, TW.yb + ty, TW.h, t, { w: TW.w, cold, lit: 1 - .35 * cold, sway: (o.sway ?? 0) + drift(t, .004, 3), owners: o.owners ?? 1, turn: o.turn ?? 0, beam: o.beam ?? .55, lean: o.lean ?? 0, fh: 40 });
    ctx.restore();
    out.tower = tw;
    for (const name of ['WORK', 'VOTE', 'TAXES']) {
      const G = ROPES[name], s = R[name] || {}, u = s.u ?? 1; if (u <= 0) continue;
      const a = tw.attach(G.k, G.side), b = G.foot;
      const rp = K.rope(ctx, a, b, t, { sag: G.sag, u, lit: s.lit ?? 0, fray: s.fray ?? 0, at: s.at ?? .5, snap: s.snap ?? 0, slack: s.slack ?? 0, col: s.cold ? STEEL : GOLD, label: name, tagU: s.tag ?? 0, tagAt: G.tag, tagSize: 26, w: 7 });
      out.ropes[name] = rp;
      if (rp && (o.holders ?? 1) > 0) { ctx.save(); ctx.globalAlpha *= (o.holders ?? 1) * (1 - .5 * dim); K.holders(ctx, t, rp, { n: 6, h: 118, let: s.let ?? 0, k0: .78, k1: .99, dir: G.side < 0 ? 1 : -1, seed: name.length * 7 }); ctx.restore(); }
      if (rp && (s.mach ?? 0) > 0) K.anchorMachine(ctx, [b[0] + (G.side < 0 ? 40 : -40), b[1] - 8], t, s.mach, { from: G.side < 0 ? -320 : 320, s: 1.1 });
      if (rp && (s.cross ?? 0) > 0) { const p = rp.pt(G.tag); Q.strike(ctx, p[0] - 80, p[1] + 50, p[0] + 80, p[1] + 34, s.cross, { lw: 6 }); }
    }
    // tension arrows along the ropes (HOW POWER WORKS)
    if ((o.arrows ?? 0) > 0) for (const name of ['WORK', 'VOTE', 'TAXES']) { const rp = out.ropes[name]; if (!rp) continue; for (const k of [.3, .62]) { const p = rp.pt(k), q = rp.pt(k + .04), ang = Math.atan2(q[1] - p[1], q[0] - p[0]) + Math.PI, e = expoOut(clamp(o.arrows * 1.4 - k * .4)); if (e <= 0) continue;
      ctx.save(); ctx.translate(p[0], p[1] - 22); ctx.rotate(ang); ctx.globalAlpha *= e; ctx.strokeStyle = GOLD.core; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-30 * e, 0); ctx.lineTo(30 * e, 0); ctx.moveTo(30 * e - 12, -9); ctx.lineTo(30 * e, 0); ctx.lineTo(30 * e - 12, 9); ctx.stroke(); ctx.restore(); } }
    // coins climbing TAXES, a ballot climbing VOTE
    if ((o.coins ?? 0) > 0 && out.ropes.TAXES) for (let i = 0; i < 5; i++) { const k = 1 - ((t * .22 + i * .2) % 1) * clamp(o.coins * 1.5), p = out.ropes.TAXES.pt(k); Q.coin(ctx, p[0], p[1] - 16, 15, { a: clamp(o.coins * 3) * Math.min(1, k * 5) }); }
    if ((o.ballot ?? 0) > 0 && out.ropes.VOTE) { const k = 1 - .85 * sineIO(o.ballot), p = out.ropes.VOTE.pt(k); K.ballot(ctx, p[0] - 4, p[1] - 44, .62, clamp(o.ballot * 4), t, { tick: 1 }); }
    // the fuse: a spark burning down the WORK rope from the tower toward the hands
    if ((o.fuse ?? 0) > 0 && out.ropes.WORK) { const rp = out.ropes.WORK, kk = clamp(o.fuse); const pts = []; for (let i = 0; i <= 30; i++) pts.push(rp.pt(i / 30 * .8)); K.fuse(ctx, pts.map((p) => [p[0], p[1] - 12]), kk, t, { w: 3 }); }
    // papers rising toward the top
    if (o.papers) o.papers.forEach(([u, title, x0, a], i) => { const al = a ?? clamp(u * 5); if (al <= 0) return; const e = sineIO(clamp(u)), top = tw.top, x = lerp(x0 ?? (i ? 1180 : 740), top[0] + (i ? 70 : -70), e), y = lerp(690 + (1 - al) * 40, top[1] + 60, e);
      K.sheet89(ctx, x, y, t, { w: lerp(170, 96, e), title, titleSize: lerp(170, 96, e) * .12, lines: 3, sign: 0, rot: (i ? .05 : -.05), glow: .6, a: al, signLine: false }); });
    if ((o.qmark ?? 0) > 0) K.qmark(ctx, TW.x - 330, 470, 230, o.qmark, t);
    if ((o.kind ?? 0) > 0) { const p = tw.attach(.94, -1); ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] - 90, p[1] + 120 * expoOut(o.kind)); ctx.stroke(); K.chip(ctx, 'KIND?', p[0] - 90, p[1] + 150 * expoOut(o.kind), o.kind, { size: 34, cross: o.kindX ?? 0 }); }
  });
  if (dim > 0) { ctx.fillStyle = K.lin(ctx, 0, 700, 0, H, [[0, rgba('#02040f', 0)], [1, rgba('#02040f', .55 * dim)]]); ctx.fillRect(-W, 700, W * 3, H); }
  out.top = viewPt(c, 1, ...out.tower.top);
  return out;
}

// ======================================================================= TODAY (act 1): a plain street at dusk, workshops and offices
export function today(ctx, t, o = {}) {
  const c = o.cam || cam0(t);
  K.ground(ctx, t, { glow: [960, 520, 1100, .3], stars: 30, seed: 6, col: '#3a4ea8' });
  view(ctx, c, .5, () => { const r = prng(3); for (let i = 0; i < 14; i++) { const x = -100 + i * 160, h = 180 + r() * 220, w = 150; ctx.fillStyle = mixHex(NIGHT.b, NIGHT.d, r()); ctx.fillRect(x, 700 - h, w - 10, h);
    for (let j = 0; j < 6; j++) for (let k = 0; k < 3; k++) if (r() < .55) { ctx.fillStyle = rgba(r() < .3 ? STEEL.lit : GOLD.lit, .3 + .35 * r()); ctx.fillRect(x + 18 + k * 42, 700 - h + 24 + j * 36, 22, 16); } } });
  view(ctx, c, .8, () => { ctx.fillStyle = K.lin(ctx, 0, 760, 0, H, [[0, '#2a3470'], [1, '#0e1440']]); ctx.fillRect(-W, 760, W * 3, H); });
  view(ctx, c, 1, () => { const pu = o.people ?? 1; if (pu <= 0) return; const r = prng(17);
    for (let i = 0; i < 9; i++) { const x0 = -200 + i * 260 + r() * 60, v = 26 + r() * 10, x = (x0 + t * v) % (W + 400) - 200; person(ctx, x, 868, 120 + r() * 20, { walk: t * 2.4 + i, dir: 1, rim: STEEL.lit, light: 1, long: r() < .4 }); }
    const yx = o.youX ?? 980; du(ctx, yx + (o.youWalk ?? 1) * ((t * 30) % 80), 872, 150, { walk: t * 2.4, dir: 1, hood: false, look: .1, light: 1 }); });
}

// ======================================================================= the explainer ground
export function plate(ctx, t, o = {}) { K.ground(ctx, t, { glow: o.glow || [960, 450, 1000, .42], stars: o.stars ?? 50, seed: o.seed ?? 3, col: o.col }); if (o.dust !== false) K.dust(ctx, o.seed ?? 3, 40, 960, 470, 900, 380, t, .4); }
// words of a row (for quote cards read by the narrator): [[word, start]]
export const rowWords = (Tm, ids) => Tm.words.filter((w) => ids.includes(w.line)).map((w) => [w.w, w.s]);

// ======================================================================= YOUR DESK AND THE STATE (act 1, 1.02–1.06, 1.23, 5.19–5.20)
// o { cam, slip 0..1 (the paycheck slides out), slice 0..1 (a slice flies to the state), ring 0..1 (revenue ring, taxes on work ≈ 2/3),
//   flow 0..1 (gold line desk → state), flowW 0..1 (its width: 1 full, .1 a trickle), stateLit 0..1, door 0..1, ballot 0..1, label 0..1,
//   others 0..1, src 'desk' | 'machines' (where the flow comes from), mach 0..1 (machine discs at the other desks) }
export const STATE = { x: 1430, yb: 742, w: 430 }, MYDESK = { x: 540, y: 812, w: 420 };
export function deskState(ctx, t, o = {}) {
  const c = o.cam || cam0(t);
  K.ground(ctx, t, { glow: [720, 560, 1100, .32], stars: 34, seed: 9 });
  view(ctx, c, .9, () => { ctx.fillStyle = K.lin(ctx, 0, 770, 0, H, [[0, '#1a245e'], [1, '#090e2e']]); ctx.fillRect(-W, 770, W * 3, H * 2); });
  view(ctx, c, .7, () => { for (const [x, y, w, dir, i] of [[150, 700, 250, 1, 0], [930, 690, 240, -1, 1]]) { const m = (o.mach ?? 0) > i * .5; K.desk(ctx, x, y, w, t, { who: m ? null : 'person', dir, lamp: m ? 0 : .6, a: o.others ?? 1, screen: 1, col: m ? CYAN.body : undefined });
    if (m) K.machine(ctx, x + w * .06, y - w * .62, w * .1, t, { pupil: false, a: clamp((o.mach - i * .5) * 3) }); } });
  let hs = null; const ST = STATE;
  view(ctx, c, 1, () => {
    hs = K.stateHouse(ctx, ST.x, ST.yb, ST.w, t, { lit: o.stateLit ?? 0, door: o.door ?? 0, label: (o.label ?? 0) > 0 ? 'THE GOVERNMENT' : null, labelU: o.label });
    // the revenue ring around the state building
    const ru = o.ring ?? 0;
    if (ru > 0) { const cx = ST.x, cy = ST.yb - 250, rr = 300, a0 = -Math.PI / 2, e = sineIO(clamp(ru * 1.3));
      ctx.save(); ctx.lineCap = 'butt'; ctx.strokeStyle = rgba(STEEL.base, .45); ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(cx, cy, rr, a0, a0 + Math.PI * 2 * e); ctx.stroke();
      const g = sineIO(span(ru, .25, 1)); ctx.strokeStyle = GOLD.lit; ctx.shadowColor = rgba(GOLD.lit, .8); ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(cx, cy, rr, a0, a0 + Math.PI * 2 * (2 / 3) * g); ctx.stroke(); ctx.restore();
      Q.count(ctx, 2, cx - 420, cy - 40, 120, span(ru, .55, .9), { pre: '≈ ', suf: '/3', warm: .9, align: 'center' });
      caps(ctx, 'TAXES ON WORK', cx - 420, cy + 20, span(ru, .65, 1), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 });
      caps(ctx, 'OF ALL FEDERAL REVENUE', cx - 420, cy + 56, span(ru, .75, 1), { size: 18, col: INK.sub, align: 'center', spacing: .18 }); }
    // your desk (you in the yellow coat)
    const d = K.desk(ctx, MYDESK.x, MYDESK.y, MYDESK.w, t, { who: 'you', dir: 1, lamp: 1, look: -.1 });
    const top = d ? d.top : MYDESK.y - MYDESK.w * .36;
    // the paycheck slip and the slice
    const su = o.slip ?? 0;
    if (su > 0) { const e = expoOut(su), x = MYDESK.x + 40 + 150 * e, y = top - 30 - 40 * e, sl = expoOut(clamp(o.slice ?? 0));
      ctx.save(); ctx.globalAlpha *= clamp(su * 3); ctx.translate(x, y); ctx.rotate(-.05);
      ctx.fillStyle = '#fbf5e4'; ctx.fillRect(-90, -40, 120, 80); T(ctx, 'PAYCHECK', -30, -12, { size: 15, weight: 600, col: '#1b2a66', align: 'center', spacing: .18 });
      ctx.fillStyle = rgba('#6a78a8', .5); ctx.fillRect(-76, 6, 90, 4); ctx.fillRect(-76, 18, 60, 4);
      ctx.restore();
      // the slice (right part): flies on an arc to the state door
      const p0 = [x + 64, y], p1 = hs.door, mx = (p0[0] + p1[0]) / 2, my = Math.min(p0[1], p1[1]) - 260, q = 1 - sl;
      const sx = q * q * p0[0] + 2 * q * sl * mx + sl * sl * p1[0], sy = q * q * p0[1] + 2 * q * sl * my + sl * sl * p1[1], sc = 1 - .6 * sl;
      ctx.save(); ctx.globalAlpha *= clamp(su * 3) * (1 - span(sl, .92, 1)); ctx.translate(sx, sy); ctx.rotate(-.05 + sl * 1.2); ctx.scale(sc, sc);
      ctx.fillStyle = '#efe2bd'; ctx.fillRect(-26, -40, 52, 80); ctx.strokeStyle = rgba(GOLD.shade, .9); ctx.setLineDash([5, 4]); ctx.strokeRect(-26, -40, 52, 80); ctx.setLineDash([]);
      T(ctx, '$', 0, 12, { size: 34, serif: true, col: GOLD.shade, align: 'center' }); ctx.restore(); }
    // the flow: a gold line from your desk to the state (its source: your desk or the machines)
    const fu = o.flow ?? 0;
    if (fu > 0) { const src = o.src === 'machines' ? [930, 470] : [MYDESK.x + 60, top - 20], p1 = hs.door, mx = (src[0] + p1[0]) / 2, my = Math.min(src[1], p1[1]) - 200, wd = o.flowW ?? 1, e = sineIO(clamp(fu));
      const pt = (k) => { const q = 1 - k; return [q * q * src[0] + 2 * q * k * mx + k * k * p1[0], q * q * src[1] + 2 * q * k * my + k * k * p1[1]]; };
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .75); ctx.lineWidth = 2 + 10 * wd; ctx.lineCap = 'round'; ctx.shadowColor = rgba(GOLD.lit, .8); ctx.shadowBlur = 14 * wd;
      ctx.beginPath(); for (let i = 0; i <= 40; i++) { const p = pt(i / 40 * e); ctx[i ? 'lineTo' : 'moveTo'](...p); } ctx.stroke();
      const n = Math.max(1, Math.round(8 * wd)); for (let i = 0; i < n; i++) { const k = ((t * .4 + i / n) % 1) * e, p = pt(k); Q.coin(ctx, p[0], p[1], 8 + 8 * wd, { a: .9 }); }
      ctx.restore(); }
    // the ballot floats down from the open door to you
    const bu = o.ballot ?? 0;
    if (bu > 0) { const e = sineIO(clamp(bu)), p0 = hs.door, p1 = [MYDESK.x + 150, top - 90], x = lerp(p0[0], p1[0], e), y = lerp(p0[1], p1[1], e) - Math.sin(Math.PI * e) * 160 + 6 * Math.sin(t * 2);
      K.ballot(ctx, x, y, 1, clamp(bu * 4), t, { tick: span(bu, .85, 1) }); }
  });
  return { door: hs ? viewPt(c, 1, ...hs.door) : [ST.x, ST.yb - 100], desk: viewPt(c, 1, MYDESK.x, MYDESK.y - 200) };
}
