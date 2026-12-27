// Film 118 · station 4 · YOUR JOB: half the list, the almost perfect contract, the promise in the concrete, the boat (4.01 to 4.38).
// One shot may hold several lines: the camera then moves on in the same place. Every time hangs on a spoken word (w) or on the start of a line (r).
import * as K from '../lib/f118_kit.mjs';
import * as L from '../lib/f118_s4.mjs';
import { R, timed } from '../lib/f118_rows.mjs';

const { E, seg, go, lerp, clamp, sway, shake, fill, clipTo, line, wire, curveOpen, poly, blob, circ, ell, rrect, join, limb, solid, glow, grad, gradR, rgba, mixc, type, textW } = K;
const { ease, along, flash, step, tone, rn, view, viewWay, face, wash, shadeLow, speck } = L;

// ---------- times: Q('4.02').pay is the second in which the word is spoken ----------
let LOOK = null;
const looker = (T) => (row) => {
  const find = (kind, phrase, nth) => {
    try { return T[kind](phrase, nth ?? 0, R[row] - 0.06); } catch { console.warn(`[s4] phrase not found: ${row} "${phrase}"`); return R[row] + 0.5; }
  };
  return { T, r: (id) => R[id], w: (phrase, nth) => find('G', phrase, nth), we: (phrase, nth) => find('GE', phrase, nth) };
};
const memo = (make) => { let kept = null; return () => (kept ??= make()); };
const times = (row, make) => memo(() => make(LOOK(row), LOOK));
const SHOTS = [];
const shot = (one) => SHOTS.push(one);

// =====================================================================================================================
// A, B · 4.01 to 4.04 · the tower in the morning, the coin in your hand, your desk on Monday at nine
// =====================================================================================================================
const QA = times('4.01', (S, at) => {
  const [b, c, d] = [at('4.02'), at('4.03'), at('4.04')];
  return { r: S.r('4.01'), cut: S.T.MR(3), easy: S.w('easy'), they: b.w('They'), pay: b.w('pay'), but: c.w('But'), monday: c.w('Monday'), nine: c.w('nine'), open: c.w('open'), laptop: c.w('laptop'), half: c.w('half'), already: c.w('already'), checked: c.w('checked'), off: c.w('off'), its: d.w("It's"), work: d.w('work'), too: d.w('too'), next: S.r('4.05') };
});
const LAP = { x: 0.2, z: 0, w: 0.62, d: 0.39 };
const PAPER = [1004, 226, 470, 614]; // where the finished contract hangs in front of the screen: MONDAY 9:00 stays free above it
function tower(ctx, t) {
  const q = QA();
  // the mirrored sun glides down the glass, the look goes down with it
  const land = q.pay, leave = land - 0.2, down = E.sio(seg(t, q.cut - 1.1, leave)), sunY = lerp(50, 12.4, down), sunX = lerp(2.6, 0, down);
  const up = E.sio(seg(t, q.but - 0.12, q.monday + 0.42)); // the camera rises from the square to your desk
  const V = view({ x: lerp(0, 3.4, up), y: lerp(0.5, 33.4, up), z: 0, pitch: lerp(along(t, -0.68, [[q.cut - 0.9, 5.2, -0.5]]), 0.215, up), F: lerp(620, 1250, up), cy: lerp(450, 540, up) });
  const passedAt = (f) => { const u = clamp((50 - (5.2 + (f + 0.5) * 3.5)) / (50 - 12.4)); return q.cut - 1.1 + (leave - q.cut + 1.1) * Math.acos(clamp(1 - 2 * u, -1, 1)) / Math.PI; };
  const passed = (f) => { const d = t - passedAt(f); return f < 2 || d < -0.2 ? 0 : E.sio(clamp(d * 1.9 + 0.38)) * (0.42 + 0.58 * Math.exp(-Math.max(0, d) * 0.9)); };
  const inGlass = 1 - seg(t, leave, leave + 0.06);
  L.towerStreet(ctx, V, t, { sun: inGlass > 0 ? [sunX, sunY] : null, sunR: 62, sunA: inGlass, sunX, passed, gold: clamp((40 - sunY) / 26) * (1 - up), sign: [ease(t, q.monday, 0.16), ease(t, q.nine, 0.16)], signX: 6.2, signA: E.sio(seg(up, 0.02, 0.3)), far: 0.9 * up });
  if (up < 0.4) {
    const f = V.p(0, 0, 14);
    // your shadow falls towards us, longer and longer
    const reach = lerp(1.5, 7.5, down), s = [[-0.24, 0, 14], [0.24, 0, 14], [0.62, 0, 14 - reach], [-0.62, 0, 14 - reach]];
    face(ctx, V, s, [[0, 0, 14], [0, 0, 14 - reach], rgba('#060922', 0.85), rgba('#060922', 0.15)]);
    K.du(ctx, f[0], f[1], 1.8 * f[2], t, { pose: 'back', light: [0, -1], rim: '#fff0c0', rimA: 1, look: 0.7 });
  }
  shadeLow(ctx, 0.5 * (1 - up));
  coinInHand(ctx, t, q, { land, leave, from: [V.p(sunX, sunY, 22)[0], V.p(sunX, sunY, 22)[1]] });
  if (t > q.but - 0.1) yourDesk(ctx, t, q);
}
function coinInHand(ctx, t, q, { land, leave, from }) {
  const come = ease(t, land - 0.78, 0.6, E.outC), gone = ease(t, q.but - 0.02, 0.62, E.in);
  if (come <= 0 || gone >= 1) return;
  const s = 2.45, x = 958 + 5 * sway(t, 2), y = lerp(1420, 790, come) - 230 * E.sio(seg(t, leave - 0.12, land + 0.06)) + 1000 * gone + 14 * shake(t, land, { f: 4, d: 8 }), shut = ease(t, q.but - 0.42, 0.42, E.sio);
  wash(ctx, x, y + 150, 640, '#ffc070', 0.32 * come * (1 - shut) * (t > leave ? 1 : 0.35));
  const fly = E.in(seg(t, leave, land)), on = t >= leave, palm = [x - 2 * s, y + 58 * s * 0.88];
  L.coinHand(ctx, x, y, s, t, shut, { coin: t >= land ? { r: 104, glint: flash(t, land + 0.12, { up: 0.12, down: 0.35 }), turn: 0.22 * shake(t, land, { f: 3.2, d: 5 }) } : null });
  if (on && t < land) {
    const cx = lerp(from[0], palm[0], fly), cy = lerp(from[1], palm[1], fly), r = lerp(62, 104, fly);
    wash(ctx, cx, cy, r * 4.5, '#ffbd70', 0.6 * (1 - fly * 0.4));
    fill(ctx, circ(cx, cy, r), gradR(ctx, cx, cy, r, '#fffde8', [0.8, '#fff3c0'], [1, '#ffd985']));
  }
  const hot = 1 - seg(t, land, land + 0.5); // still white from the sky when it lands, then it cools down to gold
  if (t >= land && hot > 0 && shut <= 0) {
    ctx.save(); ctx.globalAlpha *= 0.6 * hot ** 1.6; wash(ctx, palm[0], palm[1], 104 * 4.5, '#ffbd70', 0.6); ctx.restore();
    ctx.save(); ctx.globalAlpha *= hot ** 1.3; fill(ctx, ell(palm[0], palm[1], 106, 106 * 0.88), gradR(ctx, palm[0], palm[1], 106, '#fffde8', [0.8, '#fff3c0'], [1, '#ffd985'])); ctx.restore();
  }
}
function yourDesk(ctx, t, q) {
  const inn = ease(t, q.but + 0.02, 1.15, E.outC), rise = (1 - inn) * 1150;
  const angle = along(t, 0, [[q.open - 0.3, 0.8, 12, E.sio], [q.open + 0.3, 0.86, 105, E.sio]]), on = clamp((angle - 6) / 58), slit = E.sio(clamp(angle / 5));
  const lean = ease(t, q.its - 0.1, 1.2);
  const near = E.sio(seg(t, q.laptop, q.its + 0.35)); // while the list is read we come slowly closer; the lid stays clear of MONDAY 9:00
  const V = view({ x: 0.05 * near, y: 0.36, z: -1.14 + 0.02 * seg(t, q.but, q.laptop) + 0.16 * near + 0.06 * lean, pitch: 0.18, F: 1500, cy: 588 });
  ctx.save();
  ctx.translate(0, rise);
  L.deskTop(ctx, V, t, { on, slit, lap: LAP, posts: [-0.72 - 0.95 * (1 - inn), 1.06 + 0.95 * (1 - inn)] });
  const c = V.p(0.68, 0, 0.12);
  L.mug(ctx, c[0], c[1], 0.1 * c[2], t, { steam: 0.9 });
  const beats = [q.already, q.already + 0.23, q.checked, q.off];
  const M = L.laptop(ctx, V, t, { ...LAP, angle, on, slit, blaze: (i) => flash(t, beats[i], { up: 0.08, down: 0.5 }) });
  // the eye gets used to the screen: everything further away sinks into the blue
  if (on > 0) { ctx.fillStyle = gradR(ctx, 1230, 470, 1480, [0, rgba('#070a30', 0)], [0.34, rgba('#070a30', 0)], [0.62, rgba('#070a30', 0.42)], [1, rgba('#070a30', 0.72)]); ctx.save(); ctx.globalAlpha *= on; ctx.fillRect(-300, -300, 2520, 1700); ctx.restore(); }
  if (on > 0.3) wash(ctx, 1230, 520, 1000, '#ffbf78', 0.12 * (on - 0.3));
  shadeLow(ctx, 0.5);
  // 4.04 the finished work comes out of the first line and unfolds
  const lift = ease(t, q.its - 0.14, 0.34, E.outC);
  if (lift > 0) {
    // the list steps back while the finished page is in front of it
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= ease(t, q.its - 0.1, 0.8); fill(ctx, poly([M(0, 0), M(1, 0), M(1, 1), M(0, 1)]), '#b3a2e2'); ctx.restore();
    const [a, b] = [M(66 / 1240, 205 / 800), M(1174 / 1240, 267 / 800)], sheet = { x: PAPER[0], y: PAPER[1], w: PAPER[2] };
    if (lift < 1) { const r = [lerp(a[0], sheet.x, lift), lerp(a[1], sheet.y, lift), lerp(b[0], sheet.x + sheet.w, lift), lerp(b[1], sheet.y + sheet.w * 0.436, lift)]; K.drop(ctx, rrect(r[0], r[1], r[2] - r[0], r[3] - r[1], 3), 12, 16, '#3a2150', 0.4 * lift); fill(ctx, rrect(r[0], r[1], r[2] - r[0], r[3] - r[1], 3), tone('#ffd873', '#eddbb4', lift)); }
    else L.contractSheet(ctx, { ...sheet, open: [ease(t, q.its + 0.16, 0.5, E.sio), ease(t, q.its + 0.46, 0.5, E.sio)], check: seg(t, q.too + 0.18, q.too + 0.56) });
  }
  // the hand at the edge of the lid
  const grip = M(0.7, 0), letGo = ease(t, q.open + 0.78, 0.7, E.sio), reach = ease(t, q.monday - 0.2, 0.8, E.outC);
  if (letGo < 1) K.hand(ctx, 'pinch', grip[0] - 60 + 520 * (1 - reach) + 560 * letGo, grip[1] + 72 + 420 * (1 - reach) + 520 * letGo, 1.22, t, { m: K.skinIn(0.6), sl: K.SLEEVE.low, light: [-0.7, -0.7], close: 1 - letGo * 0.8, sleeveLen: 900, rim: '#fff0c4', rimA: Math.max(on, 0.85 * slit) });
  // you, dark and near, the light of the screen on one side
  L.youBehind(ctx, 262 - 40 * lean, 520 + 16 * lean, 1.72, t, { side: 1, on, tilt: 0.03 * lean });
  ctx.restore();
}
// the finished page is the pane of your window, seen from outside: we go into it, a band of light passes over the paper and leaves glass behind, the wall grows round it
const pageToPane = { k: 'fn', lead: 0.42, dur: 1.35, fn(ctx, u, before, after) {
  const [px, py, pw, ph] = PAPER, [qx, qy, qw, qh] = MY_PANE, kx = qw / pw, ky = qh / ph, e = E.io(u), fx = (qx - kx * px) / (1 - kx), fy = (qy - ky * py) / (1 - ky);
  const zoom = (a, b) => { ctx.translate(fx, fy); ctx.scale(a, b); ctx.translate(-fx, -fy); }, wall = E.sio(seg(u, 0.5, 0.88)), over = E.sio(seg(u, 0.05, 0.6));
  if (wall < 1) { ctx.save(); zoom(kx ** e, ky ** e); before(ctx); ctx.restore(); }
  if (over <= 0) return;
  // from here on in the measures of the new picture; the light runs from the lower left corner of the pane to the upper right one
  ctx.save(); zoom(kx ** (e - 1), ky ** (e - 1));
  const l = lerp(qx, -340, wall), r = lerp(qx + qw, 2260, wall); ctx.beginPath(); ctx.rect(l, qy, r - l, qh); ctx.clip();
  const len = Math.hypot(qw, qh), [dx, dy] = [qw / len, -qh / len], at = (p, n = 0) => [qx + dx * p - dy * n, qy + qh + dy * p + dx * n], p = lerp(-60, len + 700, over);
  ctx.save(); if (over < 1) { ctx.beginPath(); poly([at(p, -3000), at(p, 3000), at(p - 9000, 3000), at(p - 9000, -3000)])(ctx); ctx.clip(); } after(ctx); if (over < 1) speck(ctx, ...at(p), ...at(p - 620), '#ffe3a4', 0.95); ctx.restore();
  if (over < 1) { ctx.fillStyle = grad(ctx, ...at(p - 760), ...at(p + 260), rgba('#ffe2a2', 0), [0.72, rgba('#fff4d6', 0.96)], [0.78, rgba('#fff4d6', 0.96)], rgba('#fff4d6', 0)); ctx.fillRect(l, qy, r - l, qh); }
  ctx.restore();
} };
shot({ id: '4.01', pre: (R0, T) => R0['4.01'] - T.MR(3), draw: tower, out: pageToPane });

// =====================================================================================================================
// C · 4.05 to 4.08 · the glass front from outside, one camera: near your window, back to forty panes, near again
// =====================================================================================================================
const QC = times('4.05', (S, at) => {
  const [b, c, d] = [at('4.06'), at('4.07'), at('4.08')];
  return { r: S.r('4.05'), coffee: S.w('coffee'), wonder: S.w('wondering'), what: S.w('what'), fore: S.we('for'), the: b.w('The'), machine: b.w('machine'), match: b.w('match'), one: b.w('one'), inn: b.w('in'), forty: b.w('forty'), real: b.w('real'), projects: b.w('projects'), now: c.w('Now'), just: c.w('just'), over: c.w('over'), half: c.w('half'), that: d.w('That'), little: d.w('little'), more: d.w('more'), than: d.w('than'), year: d.w('year'), next: S.r('4.09') };
});
const NEAR = [240, 584, 4.35], [MX, MY, MW, MH] = L.WALL.mine, MY_PANE = [960 + (MX - NEAR[0]) * NEAR[2], 540 + (MY - NEAR[1]) * NEAR[2], MW * NEAR[2], MH * NEAR[2]]; // the first look at your window and where its pane is in the picture
const BOX = [284, 216, 64]; // the empty box in your window: middle and size, window units
const SUN = [196, 104]; // the sun you draw above it
const AGAIN = [236, 422, 3.9], SUN_AT = [960 + (MX + SUN[0] - AGAIN[0]) * AGAIN[2], 540 + (MY + SUN[1] - AGAIN[1]) * AGAIN[2]]; // the second look at your window and where the drawn sun is in it
function glass(ctx, t) {
  const q = QC(), near = NEAR, wide = [960, 512, 0.93], on2 = [957, 510, 0.955], again = AGAIN, dive = q.that; // JUST OVER HALF stands whole for a second before we go
  const cam = along(t, near, [[q.the - 0.28, 1.6, wide, E.sio], [q.one, dive - q.one, on2, (x) => x], [dive, 1.02, again, E.sio]]); // while the number stands the front comes slowly nearer
  cam[2] = Math.exp(along(t, Math.log(near[2]), [[q.the - 0.28, 1.6, Math.log(wide[2]), E.sio], [q.one, dive - q.one, Math.log(on2[2]), (x) => x], [dive, 1.25, Math.log(again[2]), E.sio]]));
  // the machine tries one job after the other
  const spot = (i) => { const [a, b] = L.paneAt(i); return [a + 87, b + 70]; }, home = spot(L.FIRST);
  const route = [[q.machine - 0.25, 0.5, spot(5)], [q.machine + 0.42, 0.42, spot(14)], [q.match + 0.1, 0.42, spot(28)], [q.one - 0.42, 0.4, home],
    ...[13, 30, 22, 11].map((i, k) => [q.forty + 0.3 + 0.56 * k, 0.4, spot(i)]), [q.now - 0.4, 0.4, home]]; // one worked; it goes on trying, and the others stay blind
  const at = along(t, [2060, 60], route), wave = [q.now + 0.02, q.half - 0.12];
  const clearT = (i) => { if (i === L.FIRST) return q.one; const k = L.FOLLOW.indexOf(i); return k < 0 ? 1e9 : k === L.FOLLOW.length - 1 ? q.half - 0.04 : lerp(wave[0], wave[1], k / 19) - 0.02; };
  const sweep = seg(t, wave[0], q.half), ring = t < wave[0] ? at : [lerp(home[0], spot(20)[0], sweep), home[1] - 150 * Math.sin(Math.PI * sweep)];
  L.glassFront(ctx, t, cam, {
    clear: (i) => seg(t, clearT(i), clearT(i) + 0.5), lit: 0.16 * ease(t, q.one + 0.1, 0.5) + 0.84 * E.sio(sweep),
    mine: (g) => { const f = fingerAt(t, q); L.yourWindow(g, t, { ...f, fog: (h) => breathOn(h, t, q), front: (h) => wipedOn(h, t, q, f) }); },
    over: (g) => {
      writing(g, t, q);
      const on = ease(t, q.machine - 0.3, 0.3) * (1 - ease(t, q.half + 0.35, 0.5));
      L.cyanRing(g, ring[0], ring[1], 90, on, { w: 6, glow: along(t, 1, [[q.one - 0.1, 0.3, 0.25], [q.forty + 0.3, 0.3, 0.9], [q.now - 0.4, 0.3, 0.25]]) });
    },
  });
  // morning clouds in the glass: from near over the whole picture, from afar only in the forty panes
  const close = seg(cam[2], 1.4, 3.6), far = 1 - seg(cam[2], 1.1, 1.8);
  if (far > 0) { const [wx, wy, ww, wh] = [L.WALL.x + 9, L.WALL.y + 9, 8 * L.WALL.w - 18, 5 * L.WALL.h - 18].map((v, i) => i > 1 ? v * cam[2] : (v - cam[i]) * cam[2] + [960, 540][i]); ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.16 * far; ctx.drawImage(L.cloudPlate(), 260 - (((t - q.r) * 74) % 900), 40, 2700, 900); ctx.restore(); }
  if (close > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.17 * close; const im = L.cloudPlate(); ctx.drawImage(im, 300 - ((t * 26) % 900), -120, 2700, 900); ctx.restore(); }
  shadeLow(ctx, 0.62);
}
// your finger: it draws the box, later the sun and the way round it. reach = 0: the hand is still at the mug
function fingerAt(t, q) {
  const boxU = seg(t, q.what - 0.42, q.fore + 0.12), pts = L.boxPts(...BOX, 3), sunU = seg(t, q.little - 0.06, q.little + 0.3), wayU = seg(t, q.little + 0.34, q.year + 0.46);
  // a sun like a snail shell, and a way round it: once all round, then a little further on a track of its own
  const sun = Array.from({ length: 120 }, (_, i) => polarAt(SUN, 1.5 + 17.5 * i / 119, -4.9 + 13.2 * i / 119)), way = Array.from({ length: 170 }, (_, i) => polarAt(SUN, 74 + 13 * E.sio(seg(i / 169, 0.78, 0.9)), -Math.PI / 2 + i / 169 * Math.PI * 2 * 1.167, 0.86));
  const tipAt = (p, v) => { const n = p.length - 1, x = clamp(v) * n, i = Math.min(n - 1, Math.floor(x)); return [lerp(p[i][0], p[i + 1][0], x - i), lerp(p[i][1], p[i + 1][1], x - i)]; };
  const later = t > q.now, tip = later ? (wayU > 0 ? tipAt(way, wayU) : tipAt(sun, sunU)) : tipAt(pts, boxU);
  const come = later ? ease(t, q.that - 0.12, 0.5, E.outC) * (1 - ease(t, q.next - 0.2, 0.5, E.in)) : ease(t, q.wonder - 0.25, 0.6, E.outC) * (1 - ease(t, q.fore + 0.35, 0.6, E.in));
  return { tip, reach: come, boxU, sunU, wayU, pts, sun, way, later };
}
const fogR = (t, q) => along(t, 0, [[q.coffee - 0.15, 1.3, 130, E.outC], [q.the + 1.2, 1.2, 470, E.sio]]);
function breathOn(g, t, q) { L.fogOn(g, ...along(t, [274, 214], [[q.the + 1.2, 1.2, [190, 250], E.sio]]), fogR(t, q)); L.fogShade(g, ...SUN, ease(t, q.the + 1.3, 1.2)); }
function wipedOn(g, t, q, { tip, reach, boxU, sunU, wayU, pts, sun, way, later }) {
  const old = 1 - ease(t, q.the + 1.05, 0.7); // the breath grows over the box
  if (boxU > 0 && old > 0) { g.save(); g.globalAlpha *= old; L.wiped(g, pts, 8.5, boxU); L.drops(g, t, [[BOX[0] - 30, BOX[1] + 32, 70, q.fore], [BOX[0] + 12, BOX[1] + 32, 118, q.fore + 0.25], [BOX[0] + 31, BOX[1] + 28, 44, q.fore + 0.1]]); g.restore(); }
  score(g, t, q);
  if (later) {
    if (wayU > 0) L.wiped(g, way, 8.6, wayU);
    if (sunU > 0) { wash(g, SUN[0], SUN[1], 96, '#ffb25a', 0.55 * ease(t, q.little, 0.4)); L.wiped(g, sun, 7.4, sunU); }
    for (let i = 0; i < 10; i++) { const u = E.back(seg(t, q.little + 0.16 + 0.012 * i, q.little + 0.46 + 0.012 * i)), a = -Math.PI / 2 + i * Math.PI / 5; if (u > 0.05) L.wiped(g, [polarAt(SUN, 29, a), polarAt(SUN, 29 + 9.5 * u, a)], 6, 1); }
    L.drops(g, t, [[SUN[0] - 40, SUN[1] + 56, 60, q.more + 0.35], [SUN[0] + 20, SUN[1] + 62, 96, q.more + 0.2]]);
  }
  if (reach > 0.9 && fogR(t, q) > 60) { // where the finger touches the glass it is clear
    g.save(); g.globalAlpha *= seg(reach, 0.9, 1); fill(g, ell(tip[0] - 0.4, tip[1] + 1, 4.8, 5.6, 0.5), '#eab077'); fill(g, ell(tip[0] - 0.8, tip[1] - 0.6, 2.7, 3.1, 0.5), '#ffdcae'); g.restore();
  }
}
const polarAt = ([x, y], r, a, sy = 1) => [x + r * Math.cos(a), y + r * sy * Math.sin(a)];
// the number of the sentence, written with a finger into the breath on your own window, like everything else on this front
function score(g, t, q) {
  const word = (str, x, y, cap, u, w, [col, lit] = ['#ffb75f', '#ffe9b4']) => { if (u > 0) for (const [d, c, k, a] of [[0.13, '#54407a', 1.16, 0.75], [0, col, 1, 1], [-0.1, lit, 0.54, 1]]) L.hwOn(g, (p, r) => [p + (d < 0 ? d * 0.4 * w : 0), r + d * w], str, x, y, cap, u, { col: c, w: k * w / cap, a }); };
  const mid = (str, cap) => 186 - L.hwW(str, cap) / 2, one = 1 - ease(t, q.now - 0.08, 0.4), half = 1 - ease(t, q.that + 0.1, 0.26);
  if (t > q.one - 0.02 && one > 0) {
    const x1 = mid('1 IN', 102), x2 = mid('40', 186);
    g.save(); g.globalAlpha *= one;
    wash(g, 186, 236, 230, '#ff9d4a', 0.4 * ease(t, q.forty, 0.5));
    word('1', x1, 136, 102, seg(t, q.one, q.one + 0.2), 15); word('IN', x1 + 1.03 * 102, 136, 102, seg(t, q.inn, q.inn + 0.24), 15);
    word('40', x2, 352, 186, seg(t, q.forty, q.forty + 0.46), 18, ['#ffbf58', '#fff3cb']);
    L.drops(g, t, [[x2 + 0.44 * 186, 358, 74, q.forty + 0.4], [x2 + 1.1 * 186, 356, 112, q.forty + 0.6], [x1 + 0.2 * 102, 140, 40, q.one + 0.5]]);
    g.restore();
  }
  if (t > q.just - 0.02 && half > 0) {
    g.save(); g.globalAlpha *= half;
    wash(g, 186, 300, 220, '#ff9d4a', 0.5 * ease(t, q.half, 0.4));
    word('JUST', mid('JUST', 88), 118, 88, seg(t, q.just, q.just + 0.22), 14.5); word('OVER', mid('OVER', 88), 233, 88, seg(t, q.over, q.over + 0.2), 14.5);
    word('HALF', mid('HALF', 106), 368, 106, seg(t, q.half, q.half + 0.26), 17.5, ['#ffbf58', '#fff3cb']);
    L.drops(g, t, [[mid('HALF', 106) + 12, 374, 60, q.half + 0.3], [mid('HALF', 106) + 224, 374, 88, q.half + 0.4]]);
    g.restore();
  }
}
// what is counted, and where it is from: on the stone above your window, with air all round
function writing(g, t, q) {
  const gone = q.now - 0.08, out = q.that, x = 55, a = (t0, t1) => ease(t, t0, 0.35) * (1 - ease(t, t1, 0.25)), put = (s, y, size, al, col = '#f1f3ff', weight = 600) => type(g, s, x, y, { size, font: 'sans', weight, col, track: size > 30 ? 0.04 : 0.02, a: al });
  put('REAL FREELANCE', 136, 41, a(q.real, gone)); put('PROJECTS', 184, 41, a(q.real, gone));
  put('REMOTE LABOR INDEX,', 224, 28.5, a(q.real + 0.4, gone), '#c3cffa', 500); put('OCTOBER 2025', 257, 28.5, a(q.real + 0.4, gone), '#c3cffa', 500);
  put('DECEMBER 2026', 184, 41, a(q.now + 0.06, out)); put('21 OF 40', 236, 41, a(q.over - 0.02, out), '#ffcf6f');
  const yearA = ease(t, q.little + 0.12, 0.3);
  if (yearA > 0) { const s = 'A LITTLE MORE THAN A YEAR', size = 20.5; type(g, s, 242, 322, { size, font: 'sans', weight: 600, align: 'center', col: '#fff3cc', track: 0.05, a: yearA }); }
}
shot({ id: '4.05', draw: glass, get out() { return sunToTable; } });

// =====================================================================================================================
// D · 4.09 to 4.12 · your list on the table: the light stops half way down, and the open lines run on to the horizon
// =====================================================================================================================
const QD = times('4.09', (S, at) => {
  const [b, c, d] = [at('4.10'), at('4.11'), at('4.12')];
  return { r: S.r('4.09'), half: S.w('half'), list: S.w('list'), done: S.w('done'), the: b.w('The'), grades: b.w('grades'), went: b.w('went'), first: b.w('first'), too: b.w('too'), its: c.w("It's"), check: c.w('check'), lunch: c.w('lunch'), whats: d.w("What's"), open: d.w('open'), decide: d.w('decisions'), find: d.w('find'), next: d.w('next'), year: d.w('year'), right: d.w('right'), never: d.w('never'), end: S.r('4.13') };
});
const HALFWAY = (L.PAGE.row(3) + L.PAGE.row(4)) / 2 + 0.045;
// one camera for 4.09 to 4.14: over the list, along its open lines towards the horizon, up to the pane in the window
const deskCam = (t) => {
  const q = QD(), e = QE();
  return view(viewWay(t, { x: 1.06, y: 2.04, z: -1.08, yaw: 0.13, pitch: 0.7, roll: -0.05, F: 1396, cy: 356 }, [
    [q.r - 0.4, 2.4, { x: 1.2, y: 1.98, z: -0.98, roll: -0.035 }], // all eight lines lie above the subtitles
    [q.the - 0.1, q.check - q.the - 0.05, { x: 1.165, y: 1.6, z: -1.02, yaw: 0.19, pitch: 0.565, roll: -0.05, F: 1300, cy: 372 }], // lower, slowly, until the lunch comes: no line leaves the picture
    [q.whats - 0.25, 1.55, { x: -1.0, y: 0.68, z: 0.42, yaw: 1.065, pitch: 0.21, roll: 0, F: 1150, cy: 480 }], // the heading of the list stays whole at the left edge
    [q.open + 0.45, e.r - q.open + 0.5, { x: -0.6, y: 0.58 }, (x) => lerp(x, E.sio(x), 0.4)],
    [q.right + 0.3, 1.15, { pitch: -0.135, cy: 560 }], // "or never": the look follows the last line, over the horizon and up into the dark
    [e.r - 0.04, 1.6, { x: 2.36, y: 0.98, z: 0.2, yaw: 1.47, pitch: 0.015, cy: 500 }],
    [e.r + 1.45, 2.2, { x: 2.46 }],
    [e.give - 0.45, 1.5, { x: 3.23, y: 0.93, z: 0.62, yaw: 1.4, pitch: 0.02, roll: 0.06, cy: 520 }],
    [e.lawyer - 0.35, e.almost - e.lawyer + 0.3, { z: 0.03, yaw: 1.45 }, (x) => lerp(x, E.sio(x), 0.6)],
    [e.almost - 0.05, 2.1, { z: -0.12 }, E.outQ],
  ]));
};
const lineIn = (i) => { const q = QD(); return [q.decide - 0.1 + (i - 4) * 0.12, q.next + 0.3 + (i - 4) * 0.14]; };
// the light: all over the table at first, then the frame of the window cuts it off half way. For "The cheap grades went first" it draws back up to the heading, line by line, and comes down once more: it never goes out
const HEAD = L.PAGE.row(0) + 0.215;
function listLook(t) {
  const q = QD(), swap = q.the - 0.02, come = ease(t, q.r - 0.12, 1.3, E.sio), back = ease(t, swap - 0.8, 0.8, E.sio), run = seg(t, swap, q.first + 0.12);
  const rowT = (i) => { const u = clamp((HEAD - (L.PAGE.row(i) + 0.05)) / (HEAD - HALFWAY)); return swap + (q.first + 0.12 - swap) * Math.acos(1 - 2 * u) / Math.PI; };
  return {
    edge: t < swap ? lerp(lerp(-1.15, HALFWAY, come), HEAD, back) : lerp(HEAD, HALFWAY, E.sio(run)),
    blaze: (i) => Math.max(flash(t, rowT(i), { up: 0.05, down: 0.55 }), 0.8 * flash(t, q.done + i * 0.07, { up: 0.06, down: 0.4 })),
    grades: seg(t, q.grades - 0.12, q.grades + 0.62),
    lines: (i) => E.sio(seg(t, ...lineIn(i))), ran: (i) => lineIn(i)[1], lineA: 1 - ease(t, q.end - 0.05, 0.6),
    box: seg(t, q.next - 0.06, q.next + 0.4), boxS: 60, boxLit: ease(t, q.right - 0.06, 0.4), things: lunch, // the light goes on in the box: now you know
    label: (g, b, vp) => {
      type(g, 'NEXT YEAR', b[0] - 58, b[1] - 40, { size: 96, col: '#fff3cf', align: 'right', a: ease(t, q.next + 0.1, 0.35) });
      if (t > q.right) type(g, 'NEVER', vp[0] - 74, vp[1] - 356, { size: 182, col: '#d9d6ff', align: 'right', a: ease(t, q.never - 0.06, 0.3) });
    },
    passes: (g, vp) => { // the last line does not stop at the horizon: it goes up into the night and gets lost there
      const u = ease(t, q.right + 0.18, 1.35, E.sio);
      if (u <= 0) return;
      K.stars(g, t, { a: 0.75 * u, dy: vp[1] - 760, hide: (X, Y) => Y > vp[1] - 330 });
      const way = curveOpen([[0, 0], [-10, -150], [4, -300], [54, -450], [136, -600], [250, -760]], 14), n = way.length - 1, m = Math.max(1, Math.round(n * u));
      for (const [k, col, a] of [[4.6, '#ffb050', 0.12], [2.2, '#ffc46c', 0.26], [1, '#fff3cb', 1]]) for (let i = 0; i < m; i++) { const v = i / n; line(g, [[vp[0] + way[i][0], vp[1] + way[i][1]], [vp[0] + way[i + 1][0], vp[1] + way[i + 1][1]]], mixc(col, '#b9b4ee', Math.min(1, v * 1.3)), k * lerp(5, 1.4, v), { a: a * (1 - v) ** 0.8, cap: 'butt' }); }
      const v = u < 1 ? u : ((t - q.right - 1.53) * 0.55) % 1, i = Math.min(n, Math.floor(v * n)), a = 0.9 * (1 - v) * Math.min(1, v * 8);
      wash(g, vp[0] + way[i][0], vp[1] + way[i][1], 70, '#ffd08a', a); fill(g, circ(vp[0] + way[i][0], vp[1] + way[i][1], lerp(8, 3, v)), rgba('#fffbe6', a));
    },
  };
}
function list(ctx, t) {
  const V = deskCam(t);
  L.listTable(ctx, V, t, { ...listLook(t), out: true });
  shadeLow(ctx, 0.5);
}
// your hand lays the packed lunch exactly on the edge of the light. It stays there: the first open line leaves the table right beside it
const LUNCH = [2.42, HALFWAY + 0.05];
function lunch(ctx, V, t) {
  const q = QD(), come = ease(t, q.check - 0.36, q.lunch - q.check + 0.34, E.outC), down = seg(t, q.lunch - 0.14, q.lunch);
  if (come <= 0) return;
  const X = lerp(3.6, LUNCH[0], come), Z = lerp(0.35, LUNCH[1], come), y = 0.1 * (1 - down) * Math.min(1, come * 4);
  if ([[-0.5, -0.3], [0.5, -0.3], [0.5, 0.3], [-0.5, 0.3]].some(([a, b]) => V.p(X + a, 0, Z + b)[3] < 0.3)) return; // the camera has passed it
  L.packedLunch(ctx, V, X, Z, 0.1, y, 0.8);
  const away = ease(t, q.lunch + 0.32, 0.55, E.in), p = V.p(X + 0.36 + 1.3 * away, y + 0.12, Z - 0.02 - 0.9 * away);
  if (away < 1) L.stillHand(ctx, '4.11 lunch', 'open', p[0], p[1], p[2] / 500 * 0.95, 1.9, { r: -0.95, spread: 0.12, curl: 0.18, thumbIn: 0.8, light: [-0.5, -0.8], sleeveLen: 1200, sl: K.SLEEVE.coat });
}
// the sun you drew fills the picture; its light draws back to the window and leaves the table lying there
const sunToTable = { k: 'fn', lead: 0.42, dur: 1.25, fn(ctx, u, before, after) {
  const z = Math.exp(Math.log(22) * clamp(u / 0.56) ** 1.7), c = SUN_AT, r = lerp(63, 90, E.outC(seg(u, 0, 0.2))) * z, a = seg(u, 0, 0.1), open = E.outQ(seg(u, 0.24, 1)), all = r > 1180;
  if (!all) { ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(z, z); ctx.translate(-c[0], -c[1]); before(ctx); ctx.restore(); wash(ctx, c[0], c[1], r * 2.5, '#ffb868', 0.42 * a); }
  // your table lies in the sun you have drawn; the glare leaves it towards the window
  ctx.save(); if (!all) { ctx.beginPath(); circ(c[0], c[1], r)(ctx); ctx.clip(); }
  if (open > 0) { after(ctx); L.lightCloses(ctx, 1760, -240, open, 2700); }
  if (!all) { ctx.globalAlpha *= a; ctx.fillStyle = gradR(ctx, c[0], c[1], r, open > 0 ? rgba('#fffbe8', 1 - seg(u, 0.24, 0.3)) : '#fffbe8', [0.72, rgba('#fff0c4', 1 - 0.85 * seg(u, 0.24, 0.36))], [0.96, rgba('#ffdc9c', 1 - 0.4 * seg(u, 0.24, 0.36))], [1, '#ffc981']); ctx.fillRect(c[0] - r - 2, c[1] - r - 2, 2 * r + 4, 2 * r + 4); }
  ctx.restore();
} };
shot({ id: '4.09', draw: list, out: { k: 'cut' } });

// =====================================================================================================================
// E · 4.13, 4.14 · the focus comes back from the horizon: a finished task, cut into the glass in front of you
// =====================================================================================================================
const QE = times('4.13', (S, at) => {
  const b = at('4.14'), c = at('4.15');
  return { r: S.r('4.13'), closer: S.w('closer'), one: S.w('one'), finished: S.w('finished'), tasks: S.w('tasks'), give: b.w('Give'), machine: b.w('machine'), lawyer: b.w("lawyer's"), assign: b.w('assignment'), almost: b.w('almost'), detail: b.w('detail'), right: b.w('right'), next: c.r('4.15') };
});
function cutGlass(ctx, t) {
  const q = QE();
  // from near the machine's ring runs over the lines once, from left to right, and the look goes with it
  const ringX = along(t, 150, [[q.machine - 0.35, q.almost - q.machine + 0.42, 1130, (x) => lerp(x, E.sio(x), 0.55)], [q.almost + 0.08, 1.75, 1560, (x) => lerp(x, E.outC(x), 0.6)]]), ringY = 640 + 26 * Math.sin((t - q.machine) * 1.1);
  const V = deskCam(t), look = t < q.r + 1.5 ? listLook(t) : null;
  const focus = ease(t, q.r + 0.1, 1.1), near = ease(t, q.give - 0.45, 1.5);
  L.townSoft(ctx, V, t, 1 + 13 * focus + 14 * near, look && ((c) => L.listTable(c, V, t, look)), look && ((c) => { look.things(c, V, t); L.openLines(c, V, t, look); }));
  if (near > 0) { ctx.fillStyle = rgba('#1b1a58', 0.3 * near); ctx.fillRect(-300, -300, 2520, 1700); }
  const M = L.paneInWindow(V), q4 = [M(0, 0), M(L.CUT.w, 0), M(L.CUT.w, L.CUT.h), M(0, L.CUT.h)], k = M(960, 500)[2] * L.CUT.s;
  L.glassBody(ctx, q4, k, { a: focus, slide: 0.05 * Math.sin((t - q.r) * 0.5) });
  const gold = (w) => E.sio(clamp((ringX - (w.x + w.w / 2) + 30 - 26 * Math.abs(w.line - 2)) / 90));
  const run = (v) => flash(t, q.almost + 0.02 + 0.34 * v, { up: 0.09, down: 0.5 }), flare = t > q.almost - 0.1 && t < q.almost + 3 ? 1 : 0; // the light runs down the crack once
  const draw = (c) => L.engraving(c, M, t, { a: focus, gold, check: clamp((t - q.finished + 0.05) / 0.45), crack: { u: 1, a: flare, run, near: true, w: 5, glow: 34, hair: 1.5 + 0.7 * near } });
  if (focus < 0.98) L.blurred(ctx, 13 * (1 - focus), draw); else draw(ctx);
  const on = ease(t, q.machine - 0.35, 0.4) * (1 - ease(t, q.right, 0.5));
  if (on > 0) { const p = M(ringX, ringY), r = 176 * p[2] * L.CUT.s; wash(ctx, p[0], p[1], r * 1.1, '#8fe6ff', 0.14 * on); L.cyanRing(ctx, p[0], p[1], r, on, { w: 8, glow: 0.55 }); }
  // you lean in until your forehead almost touches the glass
  const lean = ease(t, q.closer - 0.1, 1.5, E.sio), off = near;
  if (off < 1) L.youBehind(ctx, lerp(2350, 1590, lean) + 1250 * off, 610 + 40 * (1 - lean) + 260 * off, 1.62 + 0.9 * off, t, { side: -1, on: 0.35, tilt: -0.05 - 0.05 * lean, rim: '#ffcf96' });
  shadeLow(ctx, 0.5);
}
// the crack stays in the dark as a glowing line, runs down to the floor and is now a crack in the light of a pane
const crackToFloor = { k: 'fn', lead: 0.62, dur: 1.2, fn(ctx, u, before, after, t) {
  const a = E.sio(seg(u, 0, 0.4)), go2 = E.sio(seg(u, 0.12, 0.82)), show = E.sio(seg(u, 0.42, 1));
  if (u < 0.42) before(ctx); else after(ctx);
  ctx.fillStyle = rgba('#090b30', u < 0.42 ? a : 1 - show); ctx.fillRect(-300, -300, 2520, 1700);
  const A = L.paneInWindow(deskCam(t)), B = L.rackLight(roomView(t), 2), lit = seg(u, 0.06, 0.3) * (1 - seg(u, 0.72, 0.98));
  if (lit > 0.01) {
    const lines = L.FINE.map((pts, i) => { const from = L.resample(pts, 40), to = L.resample(L.CRACKS[2][i], 40); return from.map((p, j) => { const [x0, y0] = A(...p), [x1, y1] = B(...to[j]); return [lerp(x0, x1, go2), lerp(y0, y1, go2)]; }); });
    ctx.save(); ctx.globalAlpha *= lit; L.crackLight(ctx, lines, { w: lerp(5, 8, go2), glow: 40 }); ctx.restore();
  }
} };
shot({ id: '4.13', draw: cutGlass, get out() { return crackToFloor; } });

// =====================================================================================================================
// E · 4.15 to 4.18 · five panes and their light on the floor; one of them comes into your hands; the pen stays a hair above the glass
// =====================================================================================================================
const QF = times('4.15', (S, at) => {
  const [b, c, d] = [at('4.16'), at('4.17'), at('4.18')];
  return { r: S.r('4.15'), only: S.w('only one'), five: S.w('five'), comes: S.w('comes'), nothing: S.w('nothing'), wrong: S.w('wrong'), now: b.w('Now'), holding: b.w('holding'), contract: b.w('contract'), nearly: b.w('nearly'), perfect: b.w('perfect'), ask: c.w('Do'), sign: c.w('sign'), cant: d.w("You can't"), sure: d.w('sure'), have: d.w('have'), decide: d.w('decide'), next: S.r('4.19') };
});
function roomView(t) {
  const q = QF();
  return view(viewWay(t, { x: 0.1, y: 2.35, z: -2.95, pitch: 1.13, F: 1250, cy: 480 }, [
    [q.r - 0.42, 1.55, { x: 0, y: 3.9, z: -5.25, pitch: 0.83, cy: 505 }],
    [q.r + 1.1, 1.9, { y: 3.8, z: -5.12 }],
    [q.now - 0.5, 1.25, { x: 0.35, y: 1.62, z: -3.7, pitch: 0.2, cy: 330 }],
  ]));
}
const penUnderCloud = () => ({ ...LOOKS.cloud, m: K.skinIn(LOOKS.cloud.m), sl: K.SLEEVE.coat, sleeveLen: 900, item: (c, k) => L.pen4(c, k.x, k.y, k.s) });
const cloudAt = (t) => { const q = QF(); return ease(t, q.cant - 0.15, 1.7) * (1 - ease(t, q.next - 0.8, 0.6)); };
const CLOUD4 = (cloud) => ['#8b97cf', 0.62 * cloud]; // a cloud before the sun: everything is multiplied by this
function paneRoom(ctx, t) {
  const q = QF(), V = roomView(t), down = ease(t, q.now - 0.5, 1.25), cloud = cloudAt(t);
  const springs = { 0: q.only + 0.2, 1: q.only + 0.02, 2: 0, 4: q.only + 0.38 };
  const taken = t > q.now - 0.42, near = leanAt(t);
  ctx.save();
  if (near.z > 1) { ctx.translate(near.to[0], near.to[1]); ctx.scale(near.z, near.z); ctx.translate(-LEAN[0], -LEAN[1]); } // we go nearer to the pen while nothing happens
  const room = (c) => L.rackRoom(c, V, t, {
    crack: (k) => E.outC(seg(t, springs[k], springs[k] + 0.26)), dim: (k) => ease(t, springs[k] + 0.06, 0.6), one: ease(t, q.only + 0.4, 0.28, E.outC), inFive: ease(t, q.five + 0.06, 0.3, E.outC),
    gold: ease(t, q.nothing - 0.05, 0.5), sweep: lerp(-0.2, 1.2, seg(t, q.nothing - 0.05, q.wrong + 0.35)), source: ease(t, q.comes, 0.4), gone: taken ? { k: 2, u: ease(t, q.now - 0.42, 0.55) } : null, cloud,
  });
  L.blurred(ctx, 1 + 17 * down, room);
  if (down < 0.1) L.dust(ctx, t, [300, 160, 1640, 760], 34, '#ffe9c4', 0.6 * (1 - down * 10), 5);
  if (down > 0) { ctx.fillStyle = rgba(tone('#17114e', '#242a55', cloud), 0.44 * down); ctx.fillRect(-300, -300, 2520, 1700); wash(ctx, 1240, 40, 1100, tone('#ff8f4a', '#8f97c8', cloud), 0.42 * down * (1 - 0.6 * cloud), { sy: 0.6 }); }
  if (taken) inHands(ctx, t, q, V, cloud);
  if (cloud > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba(...CLOUD4(cloud)); ctx.fillRect(-300, -300, 2520, 1700); ctx.restore(); }
  ctx.restore();
  shadeLow(ctx, 0.5);
}
const LEAN = [726, 612];
const leanAt = (t) => { const q = QF(), u = E.sio(seg(t, q.cant - 0.3, q.next - 0.7)); return { z: lerp(1, 1.42, u), to: [lerp(726, 900, u), lerp(612, 560, u)] }; };
const leanPoint = (t, [x, y]) => { const n = leanAt(t); return [(x - LEAN[0]) * n.z + n.to[0], (y - LEAN[1]) * n.z + n.to[1]]; };
function paneAtTime(t) {
  const q = QF(), close = ease(t, q.ask - 0.62, 1.15), turnAt = along(t, 0, [[q.holding + 0.05, 0.75, -0.24, E.sio], [q.nearly - 0.78, 1.6, 0.3, E.sio], [q.ask - 0.7, 1.1, 0]]);
  const w = lerp(1200, 1960, close), pose = { cx: lerp(960, 1236, close) + 4 * sway(t, 1), cy: lerp(452, 190, close) + 5 * sway(t, 2, 0.8), w, turn: turnAt + 0.008 * sway(t, 5), tip: lerp(0.1, 0.05, close) - 0.12 * Math.sin(Math.PI * seg(t, q.holding, q.ask)), roll: -0.018 * (1 - close) + 0.006 * sway(t, 3, 0.7) };
  return { q, close, turnAt, B: L.heldPane(pose) };
}
let HAND_OFF = false, HALL_SHADE = 1, YARD_SHADE = 1; // HAND_OFF: a transition draws the hand itself; HALL_SHADE: how much of the shadow of hand and key lies on the wall
// the same hand in three rooms: under the cloud, in the hallway, over the concrete
const LOOKS = { cloud: { m: 0.7, light: [-0.35, -0.95], rim: '#b9c2e6', rimA: 0.3 }, hall: { m: 0.2, light: [-0.75, -0.65], rim: '#fff0c4', rimA: 0.9 }, yard: { m: 0.35, light: [-0.85, -0.5], rim: '#fff0c4', rimA: 0.5 } };
const lookMix = (a, b, u) => { const v = step(clamp(u), 8); return { m: K.skinIn(lerp(a.m, b.m, v)), light: a.light.map((n, i) => lerp(n, b.light[i], v)), rim: mixc(a.rim, b.rim, v), rimA: lerp(a.rimA, b.rimA, v) }; };
function inHands(ctx, t, q, V, cloud) {
  const { close, turnAt, B } = paneAtTime(t), fly = ease(t, q.now - 0.42, 1.2);
  const A = L.rackPane(V, 2), M = fly >= 1 ? B : (x, y) => { const a = A(x, y), b = B(x, y), k = Math.exp(lerp(Math.log(300), Math.log(1000), fly)) / 1000, u = (fly * 0.45 + 0.55 * (k - 0.3) / 0.7); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), b[2], 1]; };
  const q4 = [M(0, 0), M(L.CUT.w, 0), M(L.CUT.w, L.CUT.h), M(0, L.CUT.h)], px = Math.hypot(q4[1][0] - q4[0][0], q4[1][1] - q4[0][1]) / L.CUT.w;
  const S = lerp(1.42, 2.05, close), warm = 1 - cloud, skin = K.skinIn(step(0.25 + 0.45 * cloud, 6)), light = [0.15, -1], sl = K.SLEEVE.coat, inSun = { m: K.skinIn(0.25), sl, light, rim: '#ffe3a8', rimA: 1, sleeveLen: 700 }, inCloud = { ...inSun, m: K.skinIn(0.7), rim: '#b9c2e6', rimA: 0.2 };
  // the hands come up from below and take hold of the edges; the right one lets go again when the pen is wanted
  const rise = 1 - ease(t, q.now - 0.08, 0.72, E.outC), leave = ease(t, q.ask - 0.66, 0.5, E.in), off = ease(t, q.next - 1.0, 0.45, E.in);
  const el = M(0, 720), er = M(L.CUT.w, 700), HL = [el[0] + 72 * S - 260 * off, el[1] - 40 * S + 760 * rise + 620 * off], HR = [er[0] - 72 * S + 300 * leave, er[1] - 40 * S + 760 * rise + 900 * leave];
  const holds = (layer, side, at) => L.handInLights(ctx, `4.16 ${side < 0 ? 'left' : 'right'} ${layer}`, 'type', at[0], at[1], S, 2.05, cloud, { ...inSun, flip: side, layer }, { ...inCloud, flip: side, layer });
  const hands = (layer) => { if (rise < 1) holds(layer, -1, HL); if (rise < 1 && leave < 1) holds(layer, 1, HR); };
  if (rise < 1) { hands(1); L.fingersBehind(ctx, HL[0], HL[1], S, -1, { m: skin }); if (leave < 0.2) { ctx.save(); ctx.globalAlpha *= 1 - leave / 0.2; L.fingersBehind(ctx, HR[0], HR[1], S, 1, { m: skin }); ctx.restore(); } }
  if (fly < 1) fill(ctx, poly(q4), rgba('#ffe3b4', (1 - fly) ** 1.6));
  // shadow of the glass on the room behind it, then the glass itself
  L.glassBody(ctx, q4, px, { a: 1, tint: lerp(0.12, 0.1, cloud), slide: turnAt * 1.2 - 0.04, bevel: 0.014 });
  const glint = Math.exp(-(((turnAt - 0.04) / 0.075) ** 2)) * seg(t, q.holding + 0.3, q.holding + 0.6) * (1 - seg(t, q.perfect + 0.6, q.perfect + 0.9));
  L.engraving(ctx, M, t, { gold: () => warm, check: 1, sign: 1, flat: fly < 1 || close < 0.02, frost: '#c3c8e2', crack: cloud > 0 ? null : { u: 1, a: glint, hair: 1.1, w: 3.2, glow: 13, near: true } });
  if (glint > 0.02) { const c = M(1230, 720); wash(ctx, c[0], c[1], 210, '#ffa03c', 0.5 * glint); }
  if (cloud > 0) fill(ctx, poly(q4), rgba('#9aa3cf', 0.1 * cloud));
  hands(2);
  penAbove(ctx, t, q, M, q4, cloud, skin);
}
const NIB = [452, 1006]; // where the signature would begin, units of the pane
const PENS = 2.05;
const penAt = (t, M) => { const q = QF(), come = ease(t, q.ask - 0.2, 0.86, E.outC), at = M(...NIB), gap = 62 + 120 * (1 - come) - 7 * ease(t, q.decide - 0.05, 0.3) + 1.6 * sway(t, 6, 1.3); return { come, at, x: at[0] + 900 * (1 - come), y: at[1] - gap + 960 * (1 - come) }; };
function penAbove(ctx, t, q, M, q4, cloud, skin) {
  const { come, at, x, y } = penAt(t, M);
  if (come <= 0) return;
  const S = PENS, r = 19 * ease(t, q.sure - 0.25, q.next - q.sure - 0.5, (u) => u ** 0.6);
  const drop = (g) => { if (r < 1.2) return; const b = blob([[x, y - 3], [x + r * 0.72, y + r * 1.15], [x + r * 0.62, y + r * 1.95], [x, y + r * 2.25], [x - r * 0.62, y + r * 1.95], [x - r * 0.72, y + r * 1.15]], 0.9); solid(g, b, { fill: '#18246e', light: [-0.6, -0.8], lit: '#6f8bea', litW: r * 0.8, shade: '#070a2c', shadeW: r }); fill(g, ell(x - r * 0.26, y + r * 1.2, r * 0.13, r * 0.26, 0.3), '#f2f6ff'); };
  // the pen sees itself in the glass: the gap between the two is the decision
  ctx.save(); ctx.beginPath(); ctx.rect(-300, at[1], 2600, 900); ctx.clip(); ctx.beginPath(); poly(q4)(ctx); ctx.clip(); ctx.globalAlpha *= 0.34 * come; ctx.translate(0, 2 * at[1]); ctx.scale(1, -1); L.pen4(ctx, x, y, S); drop(ctx); ctx.restore();
  drop(ctx);
  if (HAND_OFF) return;
  const o = { m: K.skinIn(0.25), sl: K.SLEEVE.coat, light: LOOKS.cloud.light, rim: '#ffe3a8', rimA: 0.8, sleeveLen: 900, item: (c, k) => L.pen4(c, k.x, k.y, k.s) };
  L.handInLights(ctx, '4.17 pen', 'pinch', x, y, S, S, cloud, o, penUnderCloud());
}
// the sun comes back; the pane is the patch of light on the wall of your hallway, and the hand that held the pen holds the key
const paneToHall = { k: 'fn', lead: 0.84, dur: 1.2, fn(ctx, u, before, after, t) {
  const { B } = paneAtTime(t), f = (p) => leanPoint(t, p), qa = [B(0, 0), B(L.CUT.w, 0), B(0, L.CUT.h)].map(f), P4 = L.hallPatch(), qb = [P4[0], P4[1], P4[3]];
  HAND_OFF = true; HALL_SHADE = E.sio(seg(u, 0.7, 1));
  K.match(ctx, u, qa, qb, (c) => { before(c); fill(c, poly([qa[0], qa[1], [qa[1][0] + qa[2][0] - qa[0][0], qa[1][1] + qa[2][1] - qa[0][1]], qa[2]]), rgba('#ffe9b4', E.sio(seg(u, 0.05, 0.45)))); }, after, { open: [0.08, 0.62], ease: E.io, fade: 0.2 });
  HAND_OFF = false; HALL_SHADE = 1;
  const pen = penAt(t, B), [px, py] = f([pen.x, pen.y]), e = E.io(u), s0 = PENS * leanAt(t).z, to = handOnScreen(t), cloud = cloudAt(t), s = Math.exp(lerp(Math.log(s0), Math.log(to.s), e));
  L.inRoomLight(ctx, (c) => handAndThing(c, t, lerp(px, to.x, e), lerp(py, to.y, e), s, { thing: seg(u, 0.3, 0.74), cloud }), { multiply: CLOUD4(cloud), low: lerp(0.5, 0.42, u) });
} };
shot({ id: '4.15', draw: paneRoom, get out() { return paneToHall; } });

// =====================================================================================================================
// F · 4.19 · your hallway again: the same hand, now with the car key, and your pay hangs on the ring
// =====================================================================================================================
const QG = times('4.19', (S) => ({ r: S.r('4.19'), car: S.w('car'), hand: S.w('hand'), again: S.w('again'), only: S.w('only'), get: S.w('get'), paid: S.w('paid'), it: S.we('it'), next: S.r('4.20') }));
const HANDS = 1.62, KEYS = 1.56; // size of the hand and of the key ring in the hallway
const STICK_AT = [52 - 81 * Math.cos(52 * Math.PI / 180), 81 * Math.sin(52 * Math.PI / 180) - 62]; // from the hand to the tip of the stick, in hand units
const handInHall = (t) => { const q = QG(), up = shake(t, q.paid - 0.02, { f: 2.6, d: 4 }); return { x: 1128 + 5 * sway(t, 2), y: 452 + 6 * sway(t, 4, 0.8) - 16 * up, s: HANDS }; };
const pushIn = (t) => { const u = seg(t, QG().r - 0.2, QG().next); return 1 + 0.062 * lerp(u, E.sio(u), 0.25); }; // the hallway comes nearer, evenly, from the moment we are in it
const handOnScreen = (t) => { const h = handInHall(t), z = pushIn(t); return { x: 1180 + (h.x - 1180) * z, y: 520 + (h.y - 520) * z, s: h.s * z }; };
/** The hand of the pen (thing 0) is the hand of the key (thing 1): the pen tips over, shortens, and hangs as a key from its ring */
function handAndThing(ctx, t, x, y, s, { thing = 1, cloud = 0, wood = 0 }) {
  const q = QG(), g = [x + 52 * s, y - 62 * s], k = KEYS * s / HANDS, out = seg(thing, 0, 0.5), inn = E.outC(seg(thing, 0.42, 1)) * (1 - E.in(seg(wood, 0, 0.5))), a = 0.9 * (1 - inn) * Math.cos(inn * 5) + 0.045 * sway(t, 3, 1.4) + 0.16 * shake(t, q.paid, { f: 2.1, d: 2.2 }) + 0.1 * shake(t, q.again - 0.02, { f: 2.1, d: 2.6 });
  const o = { ...(cloud > 0 ? lookMix(LOOKS.hall, LOOKS.cloud, cloud) : lookMix(LOOKS.hall, LOOKS.yard, seg(wood, 0.1, 0.9))), sl: K.SLEEVE.coat, sleeveLen: 900 }, ks = k * lerp(0.35, 1, inn), hang = { coin: 1, swing: 0.05 * sway(t, 7, 1.7) + 0.62 * shake(t, q.paid - 0.02, { f: 2.7, d: 1.9 }), glint: Math.max(0.9 * flash(t, q.paid + 0.05, { up: 0.1, down: 0.3 }), 0.5 * flash(t, q.get, { up: 0.15, down: 0.3 })), turn: 0.35 * shake(t, q.paid, { f: 1.6, d: 1.6 }) };
  if (inn > 0) L.keyRing(ctx, g[0], g[1], ks, a, 1, hang);
  if (thing <= 0 && cloud > 0.997) L.stillHand(ctx, '4.17 pen 2', 'pinch', x, y, s, PENS, penUnderCloud());
  else if (out >= 1 && wood <= 0 && cloud <= 0) L.stillHand(ctx, '4.19 hand', 'pinch', x, y, s, HANDS, o);
  else K.hand(ctx, 'pinch', x, y, s, 0, { ...o, item: (c, kk) => { if (out < 1) { c.save(); c.translate(g[0], g[1]); c.rotate(-1.15 * E.in(out)); const z = lerp(1, 0.3, E.in(out)); c.scale(z, z); c.translate(-g[0], -g[1]); L.pen4(c, kk.x, kk.y, kk.s); c.restore(); } if (wood > 0.42) { const v = E.outC(seg(wood, 0.42, 1)), a0 = -52 * Math.PI / 180, off = 81 * s * (1 - v); c.save(); c.translate(g[0], g[1]); c.rotate(0.9 * (1 - v)); c.translate(-g[0], -g[1]); L.stick(c, x + STICK_AT[0] * s + Math.cos(a0) * off, y + STICK_AT[1] * s + Math.sin(a0) * off, a0, lerp(10, 430 * s, v), 1.25 * s, { grow: lerp(1, 1.25, v) }); c.restore(); } } });
  if (inn > 0) L.keyRing(ctx, g[0], g[1], ks, a, 2, hang);
  const fl = Math.max(thing < 1 ? Math.sin(Math.PI * seg(thing, 0.25, 0.72)) : 0, wood > 0 ? Math.sin(Math.PI * seg(wood, 0.25, 0.72)) : 0); if (fl > 0) wash(ctx, g[0] - 10 * s, g[1] + 34 * s, 130 * s, '#fff0c0', 0.8 * fl);
}
// "again": the door opens once more, and in its light stands the shadow of your daughter, who tells you something (3.32, 3.33). "paid": this time a coin hangs on the ring, and its gold runs over the wall
function lastTime(ctx, t, q) {
  const u = E.outC(seg(t, q.again - 0.12, q.again + 0.42)), at = (a, b) => lerp(a, b, u);
  const wall = [[436, 196], [at(440, 742), at(196, 222)], [at(428, 754), 868], [424, 868]], w = Math.sin(t * 5.2);
  K.patch(ctx, wall, 0.86, { op: 'over', col: '#ffe0a2', cross: 0 });
  fill(ctx, poly([[424, 868], [at(428, 754), 868], [at(250, 610), 1140], [246, 1140]]), grad(ctx, 0, 868, 0, 1120, rgba('#ffd295', 0.62), rgba('#ffd295', 0)));
  clipTo(ctx, poly([...wall.slice(0, 3), [at(250, 610), 1140], [246, 1140], wall[3]]), () => {
    L.shadowOf(ctx, '#54408c', (g) => { for (const x of [560, 588]) fill(g, poly([[x, 862], [x + 22, 862], [x - 96, 1140], [x - 140, 1140]]), '#000'); K.person(g, 588, 872, 470, t, { wear: 'plain', kid: true, hair: 'pony', pack: true, dir: 1, look: 0.5, hand: [17 + 6 * w, -62 - 13 * w], handF: [14 - 3 * w, -55 + 6 * w] }); }, 0.8);
  });
}
// the coin swings, and its gold runs over the wall, over the clock, up to where she stands
function goldOnWall(ctx, t, q) {
  const d = t - q.paid + 0.03; if (d <= 0) return;
  const sw = Math.exp(-0.7 * d) * Math.cos(d * 3.7), x = 700 + 300 * sw, y = 290 + 190 * Math.exp(-5 * d) - 40 * Math.sin(d * 3.7), a = Math.min(1, d * 12) * Math.exp(-0.25 * d);
  wash(ctx, x, y, 260, '#ffae36', 0.5 * a); wash(ctx, x, y, 104, '#ffc146', 0.92 * a, { op: 'source-over', core: 0.5, sy: 0.84 }); wash(ctx, x - 8, y - 6, 46, '#fff3c0', 0.9 * a, { op: 'source-over', core: 0.3, sy: 0.84 });
}
function hallAgain(ctx, t) {
  const q = QG(), h = handInHall(t), g = [h.x + 52 * h.s, h.y - 62 * h.s], z = pushIn(t);
  ctx.save();
  ctx.translate(1180, 520); ctx.scale(z, z); ctx.translate(-1180, -520);
  L.morningHall(ctx, t, L.HOOKCAM, { onPatch: (c, P4) => {
    if (t > q.again - 0.2) lastTime(c, t, q);
    if (HALL_SHADE <= 0) return;
    c.save(); c.globalAlpha *= HALL_SHADE;
    // everything you hold throws its shadow into the light on the wall
    const sw = 0.62 * shake(t, q.paid - 0.02, { f: 2.7, d: 1.9 }), d = [86, 62], ink4 = rgba('#5b3f72', 0.42), k = KEYS;
    const part = (clip, col) => { c.save(); if (clip) { c.beginPath(); poly(P4)(c); c.clip(); } c.translate(d[0], d[1]); fill(c, limb([[g[0] + 1, g[1] + 60 * k], [g[0] + 15 * k, g[1] + 112 * k]], [24 * k, 25 * k]), col); fill(c, limb([[g[0] + 16 * k, g[1] + 100 * k], [g[0] + 27 * k, g[1] + 214 * k]], [9 * k, 8 * k]), col); fill(c, circ(g[0] - 24 * k - 60 * sw, g[1] + 126 * k, 37 * k), col); fill(c, limb([[g[0] + 10, g[1] + 6], [g[0] + 140, g[1] + 30], [g[0] + 320, g[1] + 62], [g[0] + 1100, g[1] + 330]], [26, 82, 124, 160]), col); c.restore(); };
    part(false, rgba('#1c1a56', 0.3)); part(true, ink4); c.restore();
  } });
  goldOnWall(ctx, t, q);
  if (!HAND_OFF) handAndThing(ctx, t, h.x, h.y, h.s, {});
  shadeLow(ctx, 0.42);
  ctx.restore();
}
// the light on the wall grows until it is the light on the wet concrete, the cross of the window becomes the joints; the key is a stick
const patchToSlab = { k: 'fn', lead: 0.66, dur: 1.25, fn(ctx, u, before, after, t) {
  const P4 = L.hallPatch(), qa = [P4[0], P4[1], P4[3]], qb = [[-260, 60], [2180, 20], [-120, 1190]], e = E.io(u), a = handOnScreen(t), b = stickHand(t);
  HAND_OFF = true; HALL_SHADE = 1 - E.sio(seg(u, 0, 0.25)); YARD_SHADE = E.sio(seg(u, 0.75, 1));
  K.match(ctx, u, qa, qb, before, (c) => { c.save(); c.beginPath(); c.rect(-300, -300, 2520, 1680); c.clip(); after(c); c.restore(); }, { open: [0.3, 0.8], ease: E.io, fade: 0.4 });
  HAND_OFF = false; HALL_SHADE = YARD_SHADE = 1;
  L.inRoomLight(ctx, (c) => handAndThing(c, t, lerp(a.x, b.x - STICK_AT[0] * b.s, e), lerp(a.y, b.y - STICK_AT[1] * b.s, e) - 40 * Math.sin(Math.PI * e), Math.exp(lerp(Math.log(a.s), Math.log(b.s), e)), { wood: seg(u, 0.18, 0.78) }), { low: lerp(0.42, 0.5, u) });
} };
shot({ id: '4.19', draw: hallAgain, get out() { return patchToSlab; } });

// =====================================================================================================================
// G · 4.20 to 4.23 · a contract in wet concrete, the name that has been hard for a long time, and room for yours
// =====================================================================================================================
const QH = times('4.20', (S, at) => {
  const [b, c, d] = [at('4.21'), at('4.22'), at('4.23')];
  return { r: S.r('4.20'), contract: S.w('contract'), easier: S.w('easier'), sign: S.w('sign'), says: b.w('says'), sup: b.w('superintelligence'), has: b.w('has'), to: b.w('to'), leave: b.w('leave'), every: b.w('everybody'), better: b.w('better'), off: b.w('off'), this: c.w('This'), channel: c.w('channel'), signed: c.w('signed'), day: c.w('day'), one: c.w('one'), will: d.w('Will'), sub: d.w('subscribe'), put: d.w('put'), your: d.w('your name'), next: d.w('next'), ours: d.w('ours'), end: S.r('4.24') };
});
// the sentence: three lines, each fitted to the width of the picture
const LINES = [['SUPERINTELLIGENCE', 2.42, 1.5, 1.3], ['HAS TO LEAVE EVERYBODY', 2.02, 1.13, 1.45], ['BETTER OFF', 1.3, 0.79, 1.15]].map(([s, w, z, st]) => ({ s, z, st, cap: w / L.hwW(s, 1), x: -w / 2 }));
const wordX = (l, word) => { const i = l.s.indexOf(word); return l.x + (i ? L.hwW(`${l.s.slice(0, i - 1)}`, l.cap) + 0.69 * l.cap : 0); };
const WORDS4 = (q) => [[0, 'SUPERINTELLIGENCE', q.sup - 0.22, q.has - 0.3], [1, 'HAS', q.has, q.to - 0.08], [1, 'TO', q.to, q.leave - 0.06], [1, 'LEAVE', q.leave + 0.02, q.every - 0.07], [1, 'EVERYBODY', q.every, q.better - 0.16], [2, 'BETTER', q.better + 0.02, q.off - 0.08], [2, 'OFF', q.off, q.off + 0.34]];
function slabView(t) {
  const q = QH();
  return view(viewWay(t, { x: -0.1, y: 0.34, z: 0.44, pitch: 0.19, F: 1150, cy: 520 }, [
    [q.r - 0.6, 3.2, { y: 0.38, z: 0.34, pitch: 0.21 }],
    [q.says - 0.75, 1.25, { x: 0, y: 0.8, z: 0, pitch: 0.62, cy: 545 }],
    [q.says + 0.2, q.off + 1.3 - q.says - 0.2, { y: 0.768, z: 0.022 }, (x) => x], // while it is written we come a little closer, so that nothing stands dead still
    [q.off + 1.12, 1.15, { x: -0.3, y: 0.68, z: -0.3, pitch: 1.02, cy: 520 }], // the sentence stands whole for a second; then only the name
    [q.will - 0.42, 1.35, { x: 0.05, y: 1.32, z: -0.76, pitch: 0.86, cy: 536 }], // back again: the whole contract, the sentence and who signed it
    [q.end - 0.62, 1.35, { x: FIG.x + 0.12, y: 1150 / FIG.k, z: FIG.z + 0.118, pitch: Math.PI / 2, cy: 540 }],
  ]));
}
const FIG = { x: 0.93, z: 0.16, k: 1900 }; // where the little figure is scratched in, and how many pixels a metre has when we look straight down on it
const liftOf = (t) => 1 - ease(t, QH().sign - 0.5, 0.52, E.in); // the stick waits over the surface and goes in on "sign"
const stickHand = (t) => { const V = slabView(t), p = V.p(-0.4, 0, 1.4), up = liftOf(t); return { x: p[0] + 34 * up, y: p[1] + 6 - 118 * up, s: 1.5 }; };
const sentence = (ctx, V, t) => { for (const [i, w, a, b] of WORDS4(QH())) if (t >= a) L.furrow(ctx, L.onSlab(V, 0, LINES[i].z, LINES[i].st), w, wordX(LINES[i], w), 0, LINES[i].cap, seg(t, a, b)); };
function concrete(ctx, t) {
  const q = QH(), V = slabView(t);
  L.slab(ctx, V, t, { smooth: 2.3, name: ease(t, q.channel, 0.7), press: E.sio(seg(t, q.sub - 0.2, q.sub + 0.36)), gold: ease(t, q.sub + 0.3, 0.6) });
  if (V.pitch < 0.75) L.float(ctx, V, t, 1.3, 2.95, 0.42); // whoever smoothed it has put the float down
  // the sentence, written as it is spoken
  sentence(ctx, V, t);
  const near5 = [-2, -1, 0, 1, 2].map((k) => stickTip(q, V, t + k / 45)), tip = [0, 1].map((k) => near5.reduce((n, p) => n + p[k], 0) / 5);
  // the stick: first in your hand, then so long that the hand stays outside the picture
  const h = stickHand(t), up = ease(t, q.says - 0.7, 0.8), gone = ease(t, q.off + 0.42, 0.55, E.in);
  if (gone < 1) {
    const T0 = [h.x, h.y], p = [0, 1].map((k) => lerp(T0[k], tip[k], ease(t, q.sup - 0.72, 0.5))), a = lerp(-52, 27, up) * Math.PI / 180, P1 = [p[0] + 900 * gone, p[1] + 520 * gone];
    // its shadow lies flat on the ground, away from the sun; the higher the tip, the further off
    const high = liftOf(t), S1 = [P1[0] + 44 * high, P1[1] + 106 * high];
    fill(ctx, poly([[S1[0], S1[1] - 3], [S1[0] + 1700, S1[1] + 150 + 60 * up], [S1[0] + 1700, S1[1] + 215 + 60 * up], [S1[0], S1[1] + 4]]), rgba('#1d1850', 0.4 * (1 - gone) * YARD_SHADE));
    // it goes in, and the wet mass wells up round it
    const sink = E.outC(seg(t, q.sign - 0.02, q.sign + 0.3)) * (1 - ease(t, q.sup - 0.6, 0.3));
    if (sink > 0) { const p0 = V.p(-0.4, 0, 1.4); fill(ctx, ell(p0[0] + 4, p0[1] + 5, 46 * sink, 17 * sink), '#ffe6bd'); fill(ctx, ell(p0[0] - 3, p0[1], 45 * sink, 16 * sink), '#8d7cb0'); fill(ctx, ell(p0[0], p0[1] + 1, 29 * sink, 9.5 * sink), '#2b2360'); }
    if (HAND_OFF) { /* the transition draws it */ } else if (up < 1) { const d = 81 * h.s + 1500 * up * up, g = [P1[0] + Math.cos(a) * d, P1[1] + Math.sin(a) * d], r = a + 52 * Math.PI / 180, o = [52 * Math.cos(r) + 62 * Math.sin(r), 52 * Math.sin(r) - 62 * Math.cos(r)]; const look = { r, ...LOOKS.yard, m: K.skinIn(LOOKS.yard.m), sl: K.SLEEVE.coat, sleeveLen: 900 }, x = g[0] - o[0] * h.s, y = g[1] - o[1] * h.s;
      if (up <= 0) L.stillHand(ctx, '4.20 stick', 'pinch', x, y, h.s, h.s, { ...look, item: (c) => L.stick(c, P1[0] - x, P1[1] - y, a, 430 * h.s, 1.25 * h.s, { grow: 1.25 }) });
      else K.hand(ctx, 'pinch', x, y, h.s, 0, { ...look, item: (c) => L.stick(c, P1[0], P1[1], a, lerp(430 * h.s, 2100, up), 1.25 * h.s, { grow: lerp(1.25, 2.2, up) }) }); }
    else L.stick(ctx, P1[0], P1[1], a, 2100, 1.25 * h.s, { grow: 2.2 });
  }
  scratched(ctx, t, q, V);
  shadeLow(ctx, 0.5);
}
// the tip of the stick: along the letters, and in a low arc to the next word
function stickTip(q, V, t) {
  let last = null;
  for (const [i, w, a, b] of WORDS4(q)) {
    const l = LINES[i], M = L.onSlab(V, 0, l.z, l.st), x = wordX(l, w), at = (u) => { const p = L.hwTip(w, u); return M(x + p[0] * l.cap, p[1] * l.cap); };
    if (t < a) { const s = at(0), v = last ? E.sio(seg(t, last.t, a)) : 1; return last ? [lerp(last.p[0], s[0], v), lerp(last.p[1], s[1], v) - 26 * Math.sin(Math.PI * v)] : s; }
    if (t < b) return at(seg(t, a, b));
    last = { p: at(1), t: b };
  }
  return last.p;
}
// what your finger puts next to the name: a small figure in a raincoat, sitting
const DRAWN = (q) => [q.your - 0.12, q.end - 0.12];
function scratched(ctx, t, q, V, pose = { up: 0, stride: 0 }, { pencil = 0, finger = true, only = false } = {}) { // finger: with your finger, only: nothing but your finger
  const [a, b] = DRAWN(q);
  if (t < a - 0.6) return;
  const M = (x, y) => V.p(FIG.x + x / FIG.k, 0, FIG.z - y / FIG.k), lines = L.coatLines(L.coatPose(pose)), len = lines.map((l) => l.reduce((n, p, i) => (i ? n + Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0)), way = lines.map((l, i) => { if (!i) return 0; const e = lines[i - 1].at(-1); return 0.7 * Math.hypot(l[0][0] - e[0], l[0][1] - e[1]); }), at = seg(t, a, b) * [...len, ...way].reduce((x, y) => x + y, 0);
  let done = 0, tip = lines[0][0];
  lines.forEach((l, i) => { if (way[i] && at > done) { const e = lines[i - 1].at(-1), v = clamp((at - done) / way[i]); tip = [lerp(e[0], l[0][0], v), lerp(e[1], l[0][1], v)]; } done += way[i]; const u = clamp((at - done) / len[i]); if (u > 0) { tip = only ? l[Math.round(u * (l.length - 1))] : L.furrowLine(ctx, M, l, 7, u, { d: 2.4, a: 1 - pencil }) ?? tip; if (pencil > 0) L.ink(ctx, M, l, L.LEAD, 4.4, u, { a: pencil }); } done += len[i]; });
  if (!finger) return;
  const come = ease(t, a - 0.62, 0.6, E.outC) * (1 - ease(t, b + 0.06, 0.5, E.in)), p = M(tip[0], tip[1]);
  if (come > 0) L.stillHand(ctx, '4.23 finger', 'point', p[0] + 330 * (1 - come), p[1] + 560 * (1 - come), 1.05, 1.05, { light: [-0.85, -0.5], m: K.skinIn(0.35), sl: K.SLEEVE.coat, rim: '#fff0c4', press: 1, sleeveLen: 900 });
}
shot({ id: '4.20', draw: concrete, out: { k: 'cut' } }); // the next picture goes on in the same slab with the same camera

// =====================================================================================================================
// H · 4.24 to 4.26 · the figure gets up and walks through everything a film like this is made of: line, colour, light, grain
// =====================================================================================================================
const QI = times('4.24', (S, at) => {
  const [b, c] = [at('4.25'), at('4.26')];
  return { r: S.r('4.24'), want: S.w('Want'), how: S.w('how'), films: S.w('films'), made: S.w('made'), i: b.w('I'), share: b.w('share'), know: b.w('knowledge'), soon: b.w('soon'), wait: c.w('waitlist'), pinned: c.w('pinned'), comment: c.w('comment'), end: S.r('4.27') };
});
const FLAT_AT = (q) => q.r + 0.74; // from then on we look straight at the drawing
/** From 0 to 1 with a short start and a short stop, the same pace in between */
const pace = (u, r = 0.11) => { const v = 1 / (1 - r); return u < r ? v * u * u / (2 * r) : u < 1 - r ? v * (u - r / 2) : 1 - v * (1 - u) ** 2 / (2 * r); };
function walkAt(t) {
  const q = QI(), t0 = FLAT_AT(q) - 0.02, t1 = q.pinned - 0.5, u = seg(t, t0, t1), d = (L.MADE.stop - L.MADE.start) * pace(u);
  return { x: L.MADE.start + d, pose: { phase: d / 50, stride: Math.min(1, Math.min(u, 1 - u) * 12), up: E.sio(seg(t, q.r - 0.02, t0 + 0.12)), reach: ease(t, q.pinned - 0.52, 0.42) * (1 - ease(t, q.comment + 0.4, 0.5)) } };
}
// a pencil as long as the street puts the line down in front of the figure and makes room when the colour comes
const pencilAt = (t) => { const flat = FLAT_AT(QI()); return along(t, L.MADE.line + 6, [[flat - 0.1, 0.9, 1190, E.sio], [flat + 0.8, 0.6, 2700, E.in]]); };
function bigPencil(ctx, t, on) { // on(x, y): where a point of the drawing is in the picture
  const flat = FLAT_AT(QI()), away = 1500 * (1 - ease(t, flat - 0.46, 0.44, E.outC)) + 1500 * ease(t, flat + 0.78, 0.55, E.in);
  if (away >= 1499) return;
  const a = -0.8 + 0.03 * Math.sin(t * 9) * (1 - away / 1500), tip = on(Math.min(1200, pencilAt(t)), L.MADE.ground), x = tip[0] + away * Math.cos(a), y = tip[1] + away * Math.sin(a);
  pencil(ctx, x + 26 + 0.1 * away, y + 34 + 0.12 * away, a, 1.7, '#5a4a86'); pencil(ctx, x, y, a, 1.7);
}
/** The sheet lies on the slab where the figure is scratched in: the drawing's own x and y in the picture, as a matrix */
function onSlabNow(V) {
  const [a, b, c] = [[0, 0], [0.1, 0], [0, -0.1]].map(([x, z]) => V.p(FIG.x + x, 0, FIG.z + z)), k = FIG.k * 0.1, [x0, y0] = [L.MADE.start, L.MADE.ground + L.MADE.foot], [m, n, o, p] = [(b[0] - a[0]) / k, (b[1] - a[1]) / k, (c[0] - a[0]) / k, (c[1] - a[1]) / k];
  return [m, n, o, p, a[0] - x0 * m - y0 * o, a[1] - x0 * n - y0 * p];
}
function making(ctx, t) {
  const q = QI(), flat = FLAT_AT(q), w = walkAt(t); let on = (x, y) => [x, y];
  if (t < flat) {
    // a broad brush lays a white ground over the concrete; the scratched figure is a pencil drawing where it has been
    const V = slabView(t), wet = lerp(820, -1360, E.sio(seg(t, flat - 0.68, flat - 0.12))), m = onSlabNow(V); on = (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
    if (wet > -1360) { L.slab(ctx, V, t, { smooth: 2.3, name: 1, press: 1, gold: 1 }); sentence(ctx, V, t); scratched(ctx, t, QH(), V, w.pose, { finger: false }); }
    if (wet < 820) L.primed(ctx, wet, (c) => {
      c.save(); c.transform(...m); L.makingStreet(c, t, { camX: 960, half: 1900, x: -9e3, head: pencilAt(t), brush: 980, pose: L.coatPose() }); c.restore();
      scratched(c, t, QH(), V, w.pose, { pencil: 1, finger: false });
    });
    scratched(ctx, t, QH(), V, w.pose, { only: true });
  } else {
    const near = ease(t, q.pinned - 0.75, 1.3), follow = ease(t, flat, 1.2), camX = lerp(lerp(960, w.x + 200, follow), L.MADE.note[0] - 30, near); on = (x, y) => [x - camX + 960, y];
    L.makingStreet(ctx, t, { camX, cy: lerp(540, 556, near), z: Math.exp(lerp(0, Math.log(1.72), near)) * (1 + 0.02 * seg(t, q.comment, q.end)), x: w.x, head: pencilAt(t), brush: 980 * (1 - ease(t, flat + 0.2, 0.85)), pose: L.coatPose(w.pose), over: (c) => {
      const come = ease(t, q.pinned - 0.6, 0.45, E.outC);
      if (come > 0) L.noteSlip(c, L.MADE.note[0] - 90 * (1 - come), L.MADE.note[1] + 60 * (1 - come), lerp(0.3, 1, come), { pin: E.in(seg(t, q.pinned - 0.12, q.pinned + 0.02)), lift: 0.05 * shake(t, q.pinned, { f: 3, d: 5 }) + 0.012 * sway(t, 3) });
    } });
  }
  bigPencil(ctx, t, on);
  shadeLow(ctx, 0.55, '#1a1748');
}
// the wind takes the slip off the fence; it is the first of the sheets that stream through the hall
const slipToStream = { k: 'fn', lead: 0.6, dur: 1.2, fn(ctx, u, before, after) {
  const v = E.in(clamp(u / 0.52)), z = lerp(1, 5.2, v), w = E.sio(clamp((u - 0.42) / 0.58));
  if (u < 0.52) { ctx.save(); ctx.translate(lerp(1000, 960, v), lerp(590, 540, v)); ctx.scale(z, z); ctx.rotate(-0.16 * v); ctx.translate(-1000, -590); before(ctx); ctx.restore(); const f = seg(u, 0.32, 0.5); if (f > 0) { ctx.fillStyle = rgba('#f7e9cf', f); ctx.fillRect(-300, -300, 2520, 1700); } }
  else {
    after(ctx);
    // the sheet swings away from the eye and flies ahead into the hall
    const q = [[-0.62, -0.7], [0.62, -0.7], [0.62, 0.7], [-0.62, 0.7]].map(([a, b]) => { const s = 2300 * (1 - w) ** 2.2 + 150 * (1 - w), r = 1.1 * w, x = a * s * Math.cos(1.2 * w), y = b * s * lerp(1, 0.55, w); return [lerp(960, 905, w) + x * Math.cos(r) - y * Math.sin(r), lerp(540, 236, w) + x * Math.sin(r) + y * Math.cos(r)]; });
    if (w < 0.97) { fill(ctx, poly(q), '#f7e9cf'); clipTo(ctx, poly(q), () => speck(ctx, q[3][0], q[3][1], q[1][0], q[1][1], '#9f93c4', 0.7 * w)); }
  }
} };
shot({ id: '4.24', draw: making, out: slipToStream });

// =====================================================================================================================
// I · 4.27 to 4.31 · the office hall, one camera: deep into the distance, straight from above, then from the side as a tray
// =====================================================================================================================
const QJ = times('4.27', (S, at) => {
  const [b, c, d, e] = [at('4.28'), at('4.29'), at('4.30'), at('4.31')];
  return { r: S.r('4.27'), trouble: S.w('trouble'), office: S.w('office'), one: S.w('one'), sign: S.w('sign'), whole: S.w('whole'), floor: S.w('floor'), used: S.w('used'), write: S.w('write'), if: b.w('If'), work: b.w('work'), already: b.w('already'), done: b.w('done'), math: b.w('math'), how: c.w('How'), many: c.w('many people'), hit: c.w('hit'), nobody: c.w('nobody'), knows: c.w('knows'), yet: c.w('yet'), but: d.w('But'), empties: d.w('empties'), fl2: d.w('floor'), some: d.w('somebody'), ask: d.w('ask'), who: e.w('Who'), says: e.w('says'), work2: e.w('work'), really: e.w('really'), done2: e.w('done'), next: S.r('4.32') };
});
const MINE = L.groupAt(...L.HALL.you), HIGH = 15.6; // your table; how high the camera hangs when nobody knows how many
function officeView(t) {
  const q = QJ();
  return view(viewWay(t, { x: 0.35, y: 2.1, z: -2.6, pitch: 0.05, F: 1150, cy: 430 }, [
    [q.r - 0.4, 5.4, { z: -1.7, y: 2.0 }, (x) => x],
    [q.if - 0.5, 1.5, { x: MINE[0], y: 9.6, z: MINE[1] - 0.35, pitch: Math.PI / 2, cy: 500 }],
    [q.how - 0.2, 1.7, { y: HIGH, z: MINE[1] - 2.2, cy: 520 }],
    [q.how + 1.2, q.but - q.how - 0.9, { y: HIGH * 1.075 }],
    [q.but + 0.24, 1.3, { x: -0.4, y: 2.7, z: -6.6, pitch: 0.05, F: 1850, cy: 306 }],
    [q.who - 0.15, 2.7, { z: -3.5, x: -0.3, cy: 282 }], // up to you, as you get up
  ]));
}
const LOOSE = Array.from({ length: 40 }, (_, i) => ({ x: lerp(-5.75, 4.6, rn(i * 3 + 5) ** 1.35), z: lerp(8.55, 9.0, rn(i * 5 + 2)), y: 0.03 + 0.02 * rn(i), late: 0.1 + 0.7 * rn(i * 7), a: 6.28 * rn(i * 9) }));
// the rows at the back, as they look in the middle of the first drive
function distant(ctx, V, t, bands, a) {
  const REF = officeView(QJ().r + 2.3);
  L.farRows(ctx, V, REF, bands, t, { a, rim: '#a8ecff', light: (X, Z) => 0.5 * clamp(1.15 - (Z - REF.z) / 90) + 0.12 });
}
function office(ctx, t) {
  const q = QJ(), T = L.HALL.tray, V0 = officeView(t), side = ease(t, q.but + 0.24, 1.3), rise = ease(t, q.if - 0.5, 1.5);
  const start = q.empties - 0.05, tilt = along(t, 0, [[start, q.some - q.empties + 0.45, 0.2, E.sio]]) + 0.007 * Math.exp(-3 * Math.max(0, t - q.who)) * Math.sin(26 * Math.max(0, t - q.who)), V = tilt ? L.tipped(V0, tilt) : V0;
  // deep blue room; the far wall with the machine
  ctx.fillStyle = grad(ctx, 0, 0, 0, 1080, '#0a0c36', [0.5, '#141750'], '#0b0d38'); ctx.fillRect(-300, -300, 2520, 1700);
  if (rise < 1) hallShell(ctx, V, t);
  const R = lerp(8.4, 7.2, ease(t, q.how - 0.2, 1.7)), Lt = (X, Z) => { const d = Math.hypot(X - MINE[0], (Z - MINE[1] - 0.6) * 1.12); return lerp(0.5 * clamp(1.15 - (Z - V.z) / 90) + 0.12, clamp(1.45 - d / (R * 0.78)), rise); };
  const counted = [[0, 2, q.work], [1, 2, q.already], [2, 2, q.done], [1, 1, q.math]], blaze = (i, j) => { const c = counted.find((x) => x[0] === i && x[1] === j); return c ? Math.max(flash(t, c[2], { up: 0.1, down: 0.5 }), 0.55 * E.sio(seg(t, c[2] - 0.1, c[2] + 0.22))) * (1 - ease(t, q.how - 0.15, 1.1)) : 0; }; // a five that has been counted stays lit
  const written = (c, W) => { if (t < q.nobody - 0.3) return; const M = (x, y) => W.p(MINE[0] + x / 100, 0.003, MINE[1] - 2.48 - y / 100), o = { size: 112 }, words = [['NOBODY', q.nobody], ['KNOWS', q.knows], ['YET', q.yet]]; words.reduce((x, [s, at]) => x + 34 + L.typeOn(c, M, s, x, 36, { ...o, col: '#ffd9a0', a: ease(t, at - 0.03, 0.18) * (1 - ease(t, q.but + 0.2, 0.22)) }), -(words.reduce((w, [s]) => w + textW(s, o), 0) + 68) / 2); };
  const rim = tone('#a8ecff', '#ffe3b0', rise), full = { light: Lt, pool: rise > 0.02 ? [MINE[0], MINE[1] + 0.6, R * 1.12, 0.95 * rise] : null, floor: '#171a56', rim, i: [-4, 6], j: [0, 14] };
  // twice the camera stands still above the tables: then the floor and the people are painted once
  const held = rise < 1 || side > 0 ? '' : t < q.how - 0.2 ? '4.28' : t >= q.how + 1.5 && V0.y >= HIGH ? '4.29' : '';
  const lifted = clamp(side / 0.05); // the tray comes free of the floor it was part of
  if (held) {
    // straight from above a rising camera only makes the picture smaller: painted once, larger than the frame
    const VH = held === '4.28' ? V0 : view({ x: MINE[0], y: HIGH, z: MINE[1] - 2.2, pitch: Math.PI / 2, F: 1150, cy: 520 }), k = VH.y / V0.y, W = 2160, H = 1240, big = (part) => { const im = L.plate(`${held} ${part}`, W, H, (x) => { x.translate(120, 80); L.officeHall(x, VH, t, { ...full, part, wide: 130 }); }); ctx.drawImage(im, 960 - 1080 * k, 520 - 600 * k, W * k, H * k); };
    big('floor'); written(ctx, V0); big('people');
    if (held === '4.28') {
      const lit = L.plate('4.28 counted', W, H, (x) => { x.translate(120, 80); for (const [i, j] of counted) L.fiveOf(x, VH, t, i, j, { ...full, blaze: () => 1, noShade: true, wide: 130 }); });
      for (const [i, j] of counted) { const b = blaze(i, j); if (b < 0.004) continue; const [X, Z] = L.groupAt(i, j), a = VH.p(X - 2.68, 0.7, Z + 2.15), c = VH.p(X + 2.02, 0.7, Z - 2.15), w = c[0] - a[0], h = Math.min(c[1], 1150) - a[1]; ctx.save(); ctx.globalAlpha *= b; ctx.drawImage(lit, a[0] + 120, a[1] + 80, w, h, a[0], a[1], w, h); ctx.restore(); }
    }
  } else if (rise <= 0) {
    L.officeHall(ctx, V0, t, { ...full, part: 'floor' });
    distant(ctx, V0, t, [[10, 14], [7, 9], [5, 6], [4, 4], [3, 3]], 1);
    L.officeHall(ctx, V0, t, { ...full, part: 'people', j: [0, 2] });
  } else if (side < 0.62) {
    const dark = 1 - Math.min(1, side * 2.2); // the rest of the floor falls away into the dark
    const V2 = side ? L.shifted(V0, -11 * E.in(side)) : V0, now = { ...full, above: side ? 1 : null, without: lifted >= 1, light: (X, Z) => Lt(X, Z) * dark, pool: [MINE[0], MINE[1] + 0.6, R * 1.12, 0.95 * rise * dark], floor: tone('#171a56', '#0b0d38', side / 0.6), blaze, text: written };
    L.officeHall(ctx, V2, t, { ...now, part: 'floor' });
    if (rise < 0.8) distant(ctx, V2, t, [[10, 14], [7, 9]], 1 - seg(rise, 0.3, 0.8));
    L.officeHall(ctx, V2, t, { ...now, part: 'people', text: null, j: [0, rise < 0.8 ? 6 : 5] });
  }
  const bin = V0.p(-6.75, -2.5, 8.9), into = E.sio(seg(side, 0.45, 1)); // the basket stands under the lower end of the floor
  if (side > 0.3) {
    // the ground far below: the light goes past the floor and lies round its shadow
    ctx.save(); ctx.globalAlpha *= into; const g = V0.p(-0.2, -6, 22); ctx.translate(g[0], g[1]); ctx.scale(g[2] / 65, g[2] / 65);
    ctx.drawImage(L.plate('4.30 ground', 2600, 900, (c) => { c.translate(1300, 380); c.fillStyle = gradR(c, 0, 0, 1000, [0, '#5a4080'], [0.5, rgba('#5b437f', 0.85)], [1, rgba('#2a2562', 0)]); c.save(); c.scale(1.25, 0.36); c.fillRect(-1300, -1300, 2600, 2700); c.restore(); c.save(); c.scale(1.25, 0.36); K.stipple(c, 0, 0, 960, '#c98a80', 0.5, { pow: 0.8, top: 0.6 }); c.restore(); c.save(); c.scale(1, 0.23); c.fillStyle = gradR(c, 30, 0, 900, [0, rgba('#15164a', 0.86)], [0.42, rgba('#15164a', 0.74)], [1, rgba('#15164a', 0)]); c.fillRect(-1000, -1000, 2100, 2100); c.restore(); }), -1300, -380); ctx.restore();
    ctx.save(); ctx.globalAlpha *= into; L.wasteBasket(ctx, bin[0], bin[1] + 420 * (1 - into), 2.75 * bin[2], 'back'); ctx.restore();
  }
  if (side > 0) {
    const lampX = V0.p(0.35, 0, 9.4)[0], near = V0.p(0.35, 0, 9.4)[2] / 116, end = V.p(T.x1, -T.thick / 2, T.z0), e0 = V.p(T.x1, 0, T.z0), foot = V.p(0.35, 0.1, 9.6), grip = ease(t, q.but + 0.36, 0.8, E.outC), off = 1000 * (1 - grip), turn = -Math.atan2(V.p(T.x0, 0, T.z0)[1] - e0[1], e0[0] - V.p(T.x0, 0, T.z0)[0]) ;
    const slideT = clamp(t - start - 0.25, 0, q.who - start - 0.25), run = 0.215 * slideT ** 2;
    const hx = end[0] + off * Math.cos(0.35), hy = end[1] + off * Math.sin(0.35);
    L.layer(ctx, (tray) => L.officeHall(tray, V, t, {
      only: true, above: 1, light: (X, Z) => lerp(Lt(X, Z), clamp(1.45 - Math.abs(X - 0.35 - run) / 5.2), side), i: T.i, j: T.j, floor: tone('#171a56', '#2a2464', side), rim: '#ffe3b0', slide: (seed) => run * (0.8 + 0.4 * rn(seed)), pool: [lerp(MINE[0], 0.35, side), lerp(MINE[1] + 0.6, 10.4, side), lerp(R * 1.12, 5.4, side), 0.95],
      stand: ease(t, q.who - 0.3, 0.45, E.outC), raise: ease(t, q.who - 0.08, 0.45, E.outC), front: (c, W) => { looseSheets(c, W, V0, t, start, q.who, ease(side, 0.3, 0.5)); emptyChair(c, W, t, start + 0.3, turn); }, rimOn: ease(side, 0.04, 0.3),
    }), lifted);
    L.hangingLamp(ctx, lampX, lerp(-240, 78 - 330 * (near - 1), ease(t, q.but + 0.5, 0.9, E.outC)), 380 * near, [foot[0], foot[1] + 20, 5.0 * foot[2]], side);
    const M = (x, y) => V.p(T.x0 + 1.5 + x / 100, -T.thick + 0.27 - y / 100, T.z0 - 0.001); [['WHO', q.who], ['SAYS', q.says], ['IT’S', q.work2], ['DONE?', q.really + 0.12]].reduce((x, [s, at]) => x + L.typeOn(ctx, M, s, x, 0, { size: 100, col: '#fff0cc', a: ease(t, at - 0.04, 0.22) }) + 28, 0);
    L.liftHand(ctx, hx, hy, turn, T.thick * end[2], 1 - E.sio(seg(grip, 0.72, 1)));
    if (side > 0.3) { ctx.save(); ctx.globalAlpha *= into; L.wasteBasket(ctx, bin[0], bin[1] + 420 * (1 - into), 2.75 * bin[2], 'front'); ctx.restore(); }
  }
  if (rise < 1) { stream(ctx, V, t, q, rise); signer(ctx, t, q, rise); }
  if (rise > 0.3 && side < 0.5) counting(ctx, V, t, q);
  shadeLow(ctx, 0.5);
}
// an empty chair rolls down the floor and over its edge
function emptyChair(ctx, V, t, start, turn) {
  const T = L.HALL.tray, Z = T.z0 + 0.5, X0 = T.x0 + 1.7, g = 0.95, u = Math.max(0, t - start), edge = Math.sqrt((X0 - T.x0) / g), f = Math.max(0, u - edge); if (f > 2) return;
  const roll = Math.min(u, edge), v = 2 * g * edge, p = V.p(X0 - g * roll * roll - v * 0.2 * (1 - Math.exp(-4 * f)), -1.9 * f * f / (1 + 0.45 * f), Z); if (p[3] < 0.3) return;
  L.officeChair(ctx, p[0], p[1], p[2] * 1.3, turn - 1.9 * f * f / (0.35 + f) - 0.03 * Math.sin(u * 14) * clamp(u) * (f ? 0 : 1), 1 - Math.cos(V.pitch), 0.55 * clamp(f / 1.6));
}
// loose sheets slide down the floor and over its edge. In the air each one goes its own way: outwards first, then in long swoops under the floor, some of them towards us
function looseSheets(ctx, V, V0, t, start, stop, grown) {
  const T = L.HALL.tray, g = 0.95, air = [];
  for (const [i, s] of LOOSE.entries()) {
    const u = Math.max(0, t - start - s.late), us = Math.max(0, stop - start - s.late), edge = Math.sqrt((s.x - T.x0) / g), sit = Math.min(u, us);
    if (sit < edge) { L.flyingSheet(ctx, V, s.x - g * sit * sit, s.y, s.z, 0.5 * grown, s.a + 0.5 * sit, Math.PI / 2, 0, '#ffeccb', { shade: '#c79aa8' }); continue; }
    const f = u - edge; if (f > 5.2) continue;
    const [r1, r2, r3, r4] = [11, 17, 23, 31].map((k) => rn(i * k + 3)), loose = 1 - Math.exp(-2.4 * f), way = 6.28 * r3;
    air.push({
      f, V: L.tipped(V0, (V.tip ?? 0) * Math.exp(-4 * f)), size: 0.5,
      X: T.x0 - Math.min(1.5, 2 * g * edge * (0.1 + 0.16 * r1)) * (1 - Math.exp(-3 * f)) + (0.1 + 0.7 * r2 * r2) * f * f / (f + 0.9) + 0.42 * loose * Math.sin(2.3 * f + way),
      Y: s.y * Math.exp(-6 * f) - (0.95 + 0.5 * r4) * f * f / (f + 0.45) + 0.2 * loose * Math.sin(4.6 * f + 2 * way),
      Z: s.z + 0.2 - 0.9 * r1 * (1 - Math.exp(-0.8 * f)),
      turn: s.a + 0.5 * edge + f * (0.4 + 0.8 * r2) * (i % 2 ? 1 : -1), tip: Math.PI / 2 - loose * (0.75 + 0.75 * Math.sin(2.3 * f + way + 0.7)), roll: loose * 0.5 * Math.sin(3.1 * f + i),
    });
  }
  for (const a of air.sort((p, q) => q.Z - p.Z)) { // a sheet flares up when its face turns to the lamp, and it goes out as it sinks
    const to = [0.35 - a.X, 3.6 - a.Y, 9.4 - a.Z], n = [Math.sin(a.turn) * Math.cos(a.tip), -Math.sin(a.tip), Math.cos(a.turn) * Math.cos(a.tip)], lit = Math.abs(n[0] * to[0] + n[1] * to[1] + n[2] * to[2]) / Math.hypot(...to), down = E.sio(clamp(a.f / 2.3));
    L.flyingSheet(ctx, a.V, a.X, a.Y, a.Z, a.size, a.turn, a.tip, a.roll, mixc(mixc('#ffe9c6', '#a99cc8', step(down, 12)), '#fff3d8', step(0.6 * lit ** 3 * (1 - 0.55 * down), 10)), { shade: tone('#c79aa8', '#6a5fa6', clamp(a.f * 1.2)), from: 40 });
  }
}
function hallShell(ctx, V, t) {
  const c = V.p(0, 2.6, 62), r = 3.5 * c[2];
  // ceiling beams and walls run together at the far disc
  for (let i = 14; i >= 0; i--) { const Z = 2 + i * 4.3, a = V.p(-9.4, 4.6, Z), b = V.p(9.4, 4.6, Z), d = V.p(-9.4, 0, Z), e = V.p(9.4, 0, Z); if (a[3] < 0.3) continue; const k = i / 14, col = mixc('#0d1040', '#2b5f9c', k * 0.75); line(ctx, [d, a, b, e], col, Math.max(2, 0.16 * a[2])); }
  wash(ctx, c[0], c[1], r * 9, '#2fa8d8', 0.5); wash(ctx, c[0], c[1], r * 3.4, '#9cecff', 0.5);
  K.machine(ctx, c[0], c[1], r, t, { think: 0.8, on: 1 });
}
// sheets that come out of the far disc like a ceiling of paper and go down to one pen
const PENSPOT = [1052, 700];
function stream(ctx, V, t, q, rise) {
  const n = 150, all = [], rush = 1.6 * E.in(clamp(rise * 1.5));
  if (rise > 0.72) return;
  for (let i = 0; i < n; i++) { const u = (((i / n + (t - q.r) * 0.085 + 0.013 * rn(i)) % 1) + 1) % 1 + rush * (0.7 + 0.6 * rn(i * 11)); if (u < 1) all.push([u, i]); }
  all.sort((x, y) => x[0] - y[0]);
  for (const [u, i] of all) {
    const Z = 60 * (1 - u) ** 1.7 + 1.1, near = seg(u, 0.8, 1), spread = lerp(0.5, 3.3, Math.min(1, u * 1.5)) * (1 - 0.9 * E.sio(near)), X = lerp(0, 0.35, u) + (rn(i * 3) * 2 - 1) * spread + 0.14 * Math.sin(t * 1.7 + i), Y = lerp(2.7, 3.35, Math.min(1, u * 1.6)) + 0.3 * (rn(i * 5) - 0.5) + 0.1 * Math.sin(t * 2.1 + i * 2) - 2.15 * E.in(near), f = t * 1.4 + i * 1.9;
    const size = 0.44 * Math.min(1, u * 9) * Math.min(1, (1 - u) * 9) * (i % 3 ? 1 - seg(rise, 0.02, 0.3) : 1), dark = seg(rise, 0, 0.12) * seg(V.p(X, Y, Z)[2] * size, 40, 130); if (size < 0.01) continue;
    L.flyingSheet(ctx, V, X, Y, Z, size, 0.5 * Math.sin(f), 1.25 + 0.35 * Math.sin(f * 0.8), 0.5 * Math.sin(f * 0.6 + i), mixc(mixc('#86d8f4', i % 3 ? '#ffeccb' : '#e9d3dc', step(seg(u, 0.15, 0.75), 10)), '#3a3c86', step(dark, 16)), { shade: dark > 0.5 ? '#20225f' : undefined });
  }
}
// the one who signs: large, dark, near, with a lamp of their own
function signer(ctx, t, q, rise) {
  const off = 900 * E.in(clamp(rise * 1.6)), x = PENSPOT[0], y = PENSPOT[1] + off, sway2 = 5 * sway(t, 2);
  if (off > 880) return;
  ctx.drawImage(L.plate('4.27 desk', 2520, 520, (c) => {
    // the table edge and the sheet under the lamp
    c.translate(300, -640); const top = poly([[-300, 812], [2220, 700], [2220, 1500], [-300, 1500]]), y0 = PENSPOT[1];
    fill(c, top, grad(c, 500, 0, 1900, 0, '#1a1746', [0.42, '#a4604e'], '#231c52'));
    clipTo(c, top, () => { wash(c, x, y0 + 60, 640, '#ffb46a', 0.55, { sy: 0.4 }); speck(c, 300, 1100, 1000, 780, '#120f3c', 0.8); });
    const sh = [[x - 330, y0 - 8], [x + 220, y0 - 36], [x + 340, y0 + 118], [x - 300, y0 + 150]]; fill(c, poly(sh.map(([a, b]) => [a + 16, b + 14])), rgba('#2a1838', 0.5)); fill(c, poly(sh), grad(c, sh[3][0], 0, sh[1][0], 0, '#ffe9c4', '#fff8e6'));
    line(c, [[x - 236, y0 + 98], [x + 236, y0 + 78]], '#5a4a86', 3);
  }), -300, 640 + off);
  // the signature grows; it stays short, so that the end of the pen never covers you in the crowd
  const s = seg(t, q.one - 0.1, q.sign + 0.55), pts = Array.from({ length: 60 }, (_, i) => { const v = i / 59; return [x - 226 + 256 * v, y + 78 - 11 * v + 26 * Math.sin(v * 21) * (1 - v * 0.6) - 16 * Math.sin(v * 7)]; }), tip = L.ink(ctx, (a, b) => [a, b], pts, '#1b1f66', 5.5, s) ?? pts[0];
  K.bustBack(ctx, 330 + sway2, 700 + off, 2.9, t, { hair: 'short', lights: [[[0.85, -0.5]], [[0.85, -0.5]]], still: 2.9, tilt: 0.05 });
  L.stillHand(ctx, '4.27 signer', 'pinch', tip[0], tip[1], 1.12, 1.12, { flip: -1, m: K.SKIN.dusk, sl: K.SLEEVE.night, light: [0.75, -0.6], rim: '#ffdca4', sleeveLen: 900, item: (c, k) => L.pen4(c, k.x, k.y, k.s, Math.PI + 52 * Math.PI / 180) });
}
// your pencil goes from five to five
function counting(ctx, V, t, q) {
  const spots = [[0, 2], [1, 2], [2, 2], [1, 1]].map(([i, j]) => L.groupAt(i, j)), times2 = [q.work, q.already, q.done, q.math], start = [2300, 1300];
  const at = along(t, start, spots.map(([X, Z], i) => { const p = V.p(X + 1.0, 0.8, Z + 0.35); return [times2[i] - (i ? Math.min(0.32, times2[i] - times2[i - 1] - 0.04) : 0.62), i ? Math.min(0.3, times2[i] - times2[i - 1] - 0.05) : 0.6, [p[0], p[1]], E.sio]; }).concat([[q.math + 0.45, 0.7, [2500, 1400], E.in]]));
  if (at[0] > 2250) return;
  const hop = times2.reduce((m, T) => Math.max(m, flash(t, T, { up: 0.12, down: 0.12 })), 0), lift = 34 * (1 - hop), a = -0.72;
  pencil(ctx, at[0] + 30 + lift, at[1] + 44 + lift * 1.2, a, 1.5, '#070a2c'); pencil(ctx, at[0], at[1] - lift, a, 1.5);
}
function pencil(ctx, x, y, a, s, shadow) { // shadow = colour: only its shadow
  const M = (p) => p.map(([u, v]) => [x + (u * Math.cos(a) - v * Math.sin(a)) * s, y + (u * Math.sin(a) + v * Math.cos(a)) * s]), all = poly(M([[0, 0], [74, -19], [900, -19], [900, 19], [74, 19]]));
  if (shadow) { fill(ctx, all, rgba(shadow, 0.42)); return; }
  fill(ctx, poly(M([[0, 0], [74, -19], [68, -6], [78, 6], [74, 19]])), '#f1c99a'); fill(ctx, poly(M([[0, 0], [25, -6.4], [25, 6.4]])), '#1c1a4a');
  const L3 = [[-19, -7, '#8f8fe0'], [-7, 7, '#5a5cba'], [7, 19, '#33367e']]; for (const [v0, v1, c] of L3) fill(ctx, poly(M([[74, v0], [900, v0], [900, v1], [74, v1]])), c); line(ctx, M([[80, -18], [900, -18]]), '#dfe2ff', 2.4 * s, { a: 0.8 });
  clipTo(ctx, all, () => speck(ctx, ...M([[500, 30]])[0], ...M([[500, -14]])[0], '#1a1c58', 0.6));
}
// your raised arm becomes the stick, your hand the ball on top of it
const STICK = { foot: [326, 944], ball: [326, 227] };
const armToStick = { k: 'fn', lead: 0.66, dur: 1.45, fn(ctx, u, before, after, t) {
  const V0 = officeView(t), V = L.tipped(V0, 0.2), run = 0.215 * (QJ().who - QJ().empties - 0.2) ** 2, X = MINE[0] - 1.92 - 0.32 - run * 0.7, Z = MINE[1] - 1.04, k = V.p(X, 1, Z)[2], foot = V.p(X + 0.2, 1.4, Z), hand2 = [foot[0] + 0.07 * k, foot[1] - 0.64 * k];
  const e = E.io(u), Zm = (STICK.foot[1] - STICK.ball[1]) / Math.hypot(hand2[0] - foot[0], hand2[1] - foot[1]), z = Math.exp(Math.log(Zm) * e), at = [lerp(foot[0], STICK.foot[0], e), lerp(foot[1], STICK.foot[1], e)], place = (c, from, s) => { c.translate(at[0], at[1]); c.scale(s, s); c.translate(-from[0], -from[1]); };
  ctx.save(); place(ctx, foot, z); before(ctx); ctx.restore();
  const g = seg(u, 0.3, 0.97); if (g <= 0) return;
  const s = z / Zm, ball = [at[0] + (STICK.ball[0] - STICK.foot[0]) * s, at[1] + (STICK.ball[1] - STICK.foot[1]) * s], r = lerp(0, 2190, E.sio(g)) + 60 * Math.min(1, g * 4);
  ctx.save(); ctx.beginPath(); circ(ball[0], ball[1], r)(ctx); ctx.clip(); ctx.fillStyle = '#0a0c34'; ctx.fillRect(-300, -300, 2520, 1700); place(ctx, STICK.foot, s); after(ctx); ctx.restore(); if (g < 1) wire(ctx, circ(ball[0], ball[1], r), '#8fe6ff', 5, 0.8 * (1 - g));
} };
shot({ id: '4.27', draw: office, out: armToStick });

// =====================================================================================================================
// J · 4.32 to 4.36 · the experiment, one camera: into the game, down to the water at night, up again to the certificate
// =====================================================================================================================
const QK = times('4.32', (S, at) => {
  const [b, c, d, e] = [at('4.33'), at('4.34'), at('4.35'), at('4.36')];
  return { r: S.r('4.32'), ten: S.w('ten years ago'), learned: S.w('learned'), play: S.w('play'), game: S.w('game'), boat: S.w('boat'), race: S.w('race'), points: b.w('points'), targets: b.w('targets'), course: b.w('course'), none: b.w('none'), finishing: b.w('finishing'), so: c.w('So'), lagoon: c.w('lagoon'), circles: c.w('circles'), picking: c.w('picking'), points2: c.w('points'), forever: c.w('forever'), caught: d.w('caught'), fire: d.w('fire'), rammed: d.w('rammed'), boats: d.w('boats'), went: d.w('went'), wrong: d.w('wrong'), way: d.w('way'), still: d.w('still'), scored: d.w('scored'), about: d.w('about'), twenty: d.w('twenty'), percent: d.w('percent'), human: d.w('human'), on: e.w('On'), paper: e.w('paper'), winning: e.w('winning'), next: S.r('4.37') };
});
const { BAY, TAU } = L, CX = BAY.C[0], CY = BAY.C[1];
// the boat's way: along the course, a stop before the finish, then rounds. Down at the water everything goes slower
const TRIP = memo(() => {
  const q = QK(), len = L.courseLine.len, t0 = q.lagoon + 0.12, a = q.forever + 0.42, b = q.fire - 0.05, slow = 0.6, near = q.rammed + 0.34;
  const quick = (Math.PI / 2 + 4 * Math.PI - slow * ((b - a) / 2 + near - b)) / (a - t0 + (b - a) / 2);
  const keys = [[q.race + 0.12, 0], [q.points + 0.02, L.wayTo(BAY.targets[0][0])], [q.targets + 0.02, L.wayTo(BAY.targets[1][0])], [q.course + 0.02, L.wayTo(BAY.targets[2][0])], [q.none + 0.1, L.wayTo(1912)], [q.so - 0.1, L.wayTo(1934)], [t0, len]];
  const angle = (t) => { const x = seg(t, a, b), D = b - a; return quick * (Math.min(t, a) - t0) + (t > a ? D * (quick * x + (slow - quick) * (x ** 3 - x ** 4 / 2)) : 0) + easy(t); };
  // past the boards it only drifts on
  const c0 = q.boats + 0.45, c1 = q.way + 0.75, drift = 0.05, easy = (t) => { const y = seg(t, c0, c1), D = c1 - c0; return slow * Math.max(0, Math.min(t, c0) - b) + (t > c0 ? D * (slow * y + (drift - slow) * (y ** 3 - y ** 4 / 2)) : 0) + drift * Math.max(0, t - c1); };
  const at = (t) => (t < t0 ? L.onCourse(L.glide(keys, t, quick * BAY.rho)) : L.onRound(angle(t)));
  const hits = []; for (let k = 0; k < 3; k++) for (const [i, w] of ROUND.entries()) { const W = w + k * TAU; let lo = t0, hi = t0 + 9; for (let n = 0; n < 40; n++) { const m = (lo + hi) / 2; if (angle(m) < W) lo = m; else hi = m; } hits.push([lo, i]); }
  return { at, angle, t0, hits };
});
const ROUND = [1.9, 1.9 + TAU / 3, 1.9 + 2 * TAU / 3];
const roundAt = (i) => [CX + BAY.rho * Math.cos(Math.PI - ROUND[i]), CY + BAY.rho * Math.sin(Math.PI - ROUND[i])];
// the camera over the bay: [x, y, zoom] and the frame of the screen it is seen in
const overBay = (t) => {
  const q = QK(), trip = TRIP(), n = 9; let x = 0, y = 0; for (let i = 0; i < n; i++) { const p = trip.at(Math.min(t, trip.t0) + lerp(-0.35, 0.5, i / (n - 1))); x += p[0] / n; y += p[1] / n; }
  return along(t, [1200, 700, 0.62], [[q.race + 0.02, 1.35, [x + 120, y + 26, 1.32], E.io], [q.course + 0.25, 1.25, [2130, 610, 1.32], E.io], [q.so - 0.1, 1.35, [CX, CY + 34, 1.2], E.io]]);
};
const TITLE = { size: 50, font: 'sans', weight: 600, track: 0.14 };
function inGame(ctx, t) {
  const q = QK(), cam = overBay(t), into = ease(t, q.race + 0.02, 1.35, E.io), frame = [lerp(560, -120, into), lerp(84, -120, into), lerp(1520, 2160, into), lerp(800, 1320, into)], trip = TRIP(), night = ease(t, q.forever + 0.02, 0.62);
  ctx.fillStyle = grad(ctx, 0, 0, 0, 1080, '#0b0d38', '#070824'); ctx.fillRect(-300, -300, 2520, 1700);
  // the screen lights the room
  const [fx, fy, fw, fh] = frame, shape = rrect(fx, fy, fw, fh, lerp(54, 0, into));
  if (into < 1) { wash(ctx, fx + fw * 0.45, fy + fh * 0.5, 1250, '#2f8fb4', 0.5 * (1 - into)); fill(ctx, rrect(fx - 34, fy - 34, fw + 68, fh + 68, 84), '#15174f'); clipTo(ctx, rrect(fx - 34, fy - 34, fw + 68, fh + 68, 84), () => { speck(ctx, fx - 60, fy + fh, fx + 240, fy + fh * 0.4, '#0a0b32', 0.9); }); wire(ctx, rrect(fx - 6, fy - 6, fw + 12, fh + 12, 58), '#8fd9e0', 4, 0.5); }
  clipTo(ctx, shape, () => {
    ctx.save(); ctx.translate(lerp(fx + fw * 0.45, 960, into), lerp(fy + fh * 0.5, 540, into)); ctx.scale(cam[2], cam[2]); ctx.translate(-cam[0], -cam[1]);
    sea(ctx, t, q, trip, night); ctx.restore();
    if (into < 0.98) { // the name of the thing, on the screen
      const a = 1 - ease(t, q.race - 0.05, 0.35), k = ease(t, q.r + 0.75, 0.5); if (a > 0) { const h = 116 * k * a; ctx.fillStyle = '#11204f'; ctx.fillRect(fx, fy, fw, h); ctx.fillStyle = '#8fd9e0'; ctx.fillRect(fx, fy + h, fw, 4 * k); clipTo(ctx, rrect(fx, fy, fw, h, 0), () => type(ctx, 'A REAL EXPERIMENT, 2016', 1250, fy + 77, { ...TITLE, align: 'center', col: '#fff3dc' })); }
      const g = poly([[fx + 980, fy], [fx + 1160, fy], [fx + 700, fy + fh], [fx + 420, fy + fh]]); fill(ctx, g, rgba('#d8f6f6', 0.05 * (1 - into))); }
  });
  if (into < 0.9) { const steer = 0.2 * Math.sin((t - q.r) * 1.9) * ease(t, q.learned - 0.4, 0.8) + 0.1 * ease(t, q.race, 0.4), z = 1 + 1.7 * into; ctx.save(); ctx.translate(326 - 1000 * into, 1024 + 260 * into); ctx.scale(z, z); fill(ctx, poly([[-900, -64], [1900, -96], [1900, 500], [-900, 500]]), grad(ctx, 0, -90, 0, 160, '#1b1d58', '#0a0b30')); clipTo(ctx, poly([[-900, -64], [1900, -96], [1900, 500], [-900, 500]]), () => speck(ctx, 900, -110, 820, 120, '#3f7fa6', 0.5)); L.joystick(ctx, 0, -72, 1.12, steer, t, { on: ease(t, q.r - 0.2, 0.4) }); ctx.restore(); }
  shadeLow(ctx, 0.5);
}
// everything on the water, in map units
function sea(ctx, t, q, trip, night) {
  L.bay(ctx, t);
  const w = t > trip.t0 ? trip.angle(t) : 0, M = (x, y) => [x, y];
  // rings of the wake: first the boat's own rounds, then the rounds of all the hours after them
  L.rosette(ctx, M, Math.max(0, w - 4 * Math.PI), w, '#e4faf0', 7, 0.55 * Math.min(1, w));
  for (let j = 2; j < L.LAPS; j++) { const u = E.sio(seg(t, q.picking + (j - 2) * 0.17, q.picking + (j - 2) * 0.17 + 0.8)); L.rosette(ctx, M, j * TAU, (j + u) * TAU, j % 3 ? '#d9f4f0' : '#ffe9c9', 5, 0.5); }
  const now = trip.at(t), back = Array.from({ length: 44 }, (_, i) => trip.at(t - i * 0.022)), moving = Math.hypot(now[0] - back[6][0], now[1] - back[6][1]) / 60;
  if (t > q.race) L.wake(ctx, back, 30, clamp(moving));
  // targets on the course and on the round
  const words = [q.points, q.targets, q.course];
  BAY.targets.forEach(([x, y], i) => { const h = words[i] + 0.02; if (t < h) L.target(ctx, x, y, 52, 1, t, i); plus(ctx, x, y, t - h); });
  for (let i = 0; i < 3; i++) { const [x, y] = roundAt(i), last = trip.hits.filter(([a, k]) => k === i && a <= t).pop(), up = last ? E.back(seg(t, last[0] + 0.55, last[0] + 0.95)) : ease(t, q.so + 0.5 + i * 0.1, 0.5, E.back); L.target(ctx, x, y, 50, clamp(up, 0, 1.2), t, i + 4); if (last) plus(ctx, x, y, t - last[0], 0.8, true); }
  // the others wait at the start and then go on along the course
  [[640, 520, 470], [905, 860, 700], [1020, 560, 390]].forEach(([y0, y1, y2], i) => {
    const go2 = Math.max(0, t - q.race - 0.2 - 0.1 * i), x = 262 + (318 - 22 * i) * (go2 - 0.55 * (1 - Math.exp(-go2 / 0.55))), yy = L.glide([[262, y0], [1000 + 120 * i, y1], [1850, y2]], x), y3 = L.glide([[262, y0], [1000 + 120 * i, y1], [1850, y2]], x + 20); if (x > 2700) return;
    if (go2 > 0.3) L.wake(ctx, Array.from({ length: 16 }, (_, k) => [x - k * 13, L.glide([[262, y0], [1000 + 120 * i, y1], [1850, y2]], x - k * 13)]), 22, 0.6 * clamp(go2 - 0.3)); L.boat(ctx, L.flatView(x, yy, 42, 0), 0, 0, Math.atan2(yy - y3, 20), 1, t, L.OTHERS[i]);
  });
  // the finish pays nothing
  const z = ease(t, q.none - 0.06, 0.45, E.back), za = ease(t, q.none - 0.06, 0.2) * (1 - ease(t, q.so + 0.35, 0.5)); if (za > 0) { ctx.save(); ctx.translate(2420, 640); ctx.scale(z, z); type(ctx, '0', 0, 34, { size: 330, align: 'center', col: '#fff3dc', a: za }); type(ctx, 'POINTS', 0, 96, { size: 38, font: 'sans', weight: 600, track: 0.16, align: 'center', col: '#fff3dc', a: za * ease(t, q.finishing - 0.1, 0.3) }); ctx.restore(); }
  if (night > 0) { ctx.fillStyle = rgba('#0b0f40', 0.7 * step(night, 24)); ctx.fillRect(-500, -400, 4000, 2700); }
  L.boat(ctx, L.flatView(now[0], now[1], 44, 0), 0, 0, now[2], 1, t, { machine: 1, light: [-0.7, 0.7], dark: 0.45 * night });
  heap(ctx, t, q, trip);
}
/** A plus, drawn: (x, y) = its middle, s = its size */
const plusSign = (ctx, x, y, s, a = 1, col = '#fff3dc') => { if (a <= 0.004 || s < 0.5) return; const w = 0.13 * s, h = 0.5 * s; for (const [d, c, k] of [[0.07 * s, rgba('#0b2a5a', 0.5 * a), 1.12], [0, rgba(col, a), 1]]) { ctx.beginPath(); ctx.rect(x - w * k + d, y - h * k + d, 2 * w * k, 2 * h * k); ctx.rect(x - h * k + d, y - w * k + d, (h - w) * k, 2 * w * k); ctx.rect(x + w * k + d, y - w * k + d, (h - w) * k, 2 * w * k); ctx.fillStyle = c; ctx.fill(); } };
// every ring that is hit throws a plus into the middle of the lagoon, and there it stays: lap after lap, then all the hours after them. No number, because nobody has published one
const HEAP = memo(() => { const q = QK(), own = TRIP().hits.filter(([a]) => a < q.forever + 0.4).map(([a, i]) => ({ a, i })), n = 84, t0 = q.picking + 0.3, t1 = q.forever + 0.55; return [...own, ...Array.from({ length: n }, (_, j) => ({ a: lerp(t0, t1, ((j + 1) / n) ** 0.62), i: -1 }))].sort((x, y) => x.a - y.a); });
function heap(ctx, t, q, trip) {
  const gone = 1 - ease(t, q.forever + 0.56, 0.34), all = HEAP(); if (gone <= 0 || t < all[0].a) return;
  const come = all.map((p) => E.sio(seg(t, p.a, p.a + (p.i < 0 ? 0.24 : 0.5)))), n = come.reduce((x, y) => x + y, 0), c = Math.min(46, 138 / Math.sqrt(Math.max(1, n))), mid = [CX, CY - 40];
  all.forEach((p, j) => {
    const u = come[j]; if (u <= 0) return;
    const r = c * Math.sqrt(j + 0.3), w = j * 2.39996 - 1.2, to = [mid[0] + r * Math.cos(w), mid[1] + r * Math.sin(w)], from = p.i < 0 ? to : roundAt(p.i), lift = Math.sin(Math.PI * u) * (p.i < 0 ? 0 : 46);
    plusSign(ctx, lerp(from[0], to[0], u), lerp(from[1], to[1], u) - lift, c * 0.94 * (p.i < 0 ? E.back(u) : lerp(2.1, 1, u)), gone * Math.min(1, u * 6), p.i < 0 && j % 7 ? '#fff3dc' : '#ffd08c');
  });
  type(ctx, 'POINTS', CX, CY + 152, { size: 46, font: 'sans', weight: 600, track: 0.18, align: 'center', col: '#fff6e2', a: gone * ease(t, all[0].a + 0.25, 0.4) });
}
function plus(ctx, x, y, d, s = 1, quiet = false) { // quiet: only the water, the plus itself flies to the others
  if (d < 0 || d > 1.3) return;
  L.splash(ctx, x, y, 44 * s, clamp(d / 0.7)); if (!quiet) plusSign(ctx, x, y - 40 - 46 * E.outC(clamp(d / 0.6)), 84 * E.back(clamp(d / 0.28)), 1 - ease(d, 0.85, 0.4));
}
// ---------- down at the water: the fire is the only light ----------
const REEDS = [[-1.62, 13, 1], [4.55, 15, 90]], HUMAN = 1.75, POLE = [2.72, -10.9]; // metres on the gauge; one tick is ten percent
function nightView(t) {
  const q = QK(), D = L.DIPLOMA, k = D.k * 35, fall = ease(t, q.forever + 0.66, 1.25, E.sio), climb = ease(t, q.on - 0.85, 1.35, E.sio);
  const way = viewWay(t, { x: 0, y: 1400 / 42, z: 1.64, pitch: 0.045, F: 1400, cy: 430 }, [
    [q.forever + 0.66, 1.25, { x: -1.0, y: 1.3, z: -15.6 }],
    [q.fire + 0.35, 1.3, { x: 0.3 }],
    [q.boats + 0.2, 1.2, { x: 2.1 }],
    [q.way + 0.2, 1.3, { x: 3.0, pitch: -0.055 }],
    [q.on - 0.85, 1.35, { x: (960 - D.x) / k, y: 1400 / k, z: (D.y - 430) / k }],
  ]);
  // coming down and going up, the look stays on the lagoon
  const pitch = lerp(lerp(Math.PI / 2, way.pitch, fall ** 2.1), Math.PI / 2, 1 - (1 - climb) ** 2.1), hit = shake(t, q.rammed, { f: 7, d: 7 }) + 0.8 * shake(t, q.boats, { f: 7, d: 7 });
  return view({ ...way, pitch, cx: 960 + 13 * hit, cy: way.cy + 9 * hit });
}
const shoved = (t, t0) => { const d = Math.max(0, t - t0); return { d, push: 1 - Math.exp(-2.3 * d), roll: 0.95 * Math.exp(-1.5 * d) * Math.sin(4.4 * d), hop: 0.3 * Math.exp(-2.4 * d) * Math.abs(Math.sin(5 * d)) }; };
// water thrown up where two boats meet: a crown of fingers that rises, leans out and falls back, a ring of foam that runs away on the water
function spray(ctx, V, X, Z, d, seed) {
  if (d <= 0 || d > 1.3) return;
  const c = V.p(X, 0, Z), k = c[2], G = 4.9, at = (x, y, z = 0) => [c[0] + x * k, c[1] - y * k + z * 0.16 * k], gone = 1 - clamp((d - 0.7) / 0.6);
  for (const [m, a, w] of [[1, 0.6, 0.07], [0.66, 0.4, 0.045]]) { const R = (0.4 + 1.7 * E.outC(clamp(d / 1.2))) * m; wire(ctx, ell(c[0], c[1] + 0.05 * k, R * k, R * 0.19 * k), '#f3dfe6', w * k * (0.3 + 0.7 * gone), a * gone); }
  const row = (n, z, tall, col, lit, s0) => {
    const f = [], tips = [], foot = E.outC(clamp(d / 0.14)) * E.sio(clamp((tall * 1.08 / G - d) / 0.28)); // it swells up, and at the end it all sinks back into the lagoon
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) / n - 0.5) * 2 + 0.16 * (rn(i * 3 + s0) - 0.5), v = tall * (0.72 + 0.42 * rn(i * 7 + s0)) * (1 - 0.3 * a * a), y = v * d - G * d * d; if (y < 0) continue;
      const b = a * (0.3 + 0.34 * d), m = a * (0.36 + 0.74 * d), e = a * (0.42 + (1.5 + 0.6 * rn(i * 5 + s0)) * d), w = 0.15 * (1 - 0.35 * clamp(d / 0.9)) * clamp((v / G - d) / 0.2);
      f.push(limb([at(b, -0.05, z), at(m, y * 0.6, z), at(e, y, z)], [w * k, w * 0.66 * k, w * 0.3 * k])); tips.push([at(e + a * 0.09, y + 0.15 + 0.2 * d, z), w * (0.26 + 0.24 * rn(i * 11 + s0)) * k]);
    }
    if (!f.length && foot <= 0) return;
    const mound = Math.max(0, tall * 0.72 * d - G * d * d) * 0.5, q = join(...f, ell(c[0], c[1] + z * 0.16 * k, (0.42 + 0.5 * d) * foot * k, (0.06 + mound) * foot * k)); fill(ctx, q, col);
    clipTo(ctx, q, () => { speck(ctx, c[0] - 1.1 * k, c[1] - 0.5 * k, c[0] + 0.35 * k, c[1] - 0.35 * k, lit, 0.95); speck(ctx, c[0], c[1] + 0.16 * k, c[0], c[1] - 0.3 * k, '#6a5cae', 0.6); });
    for (const [p, r] of tips) fill(ctx, circ(p[0], p[1], r * clamp(d / 0.16)), lit);
  };
  row(7, -0.7, 4.1, '#a894cc', '#f3cdbb', seed); row(9, 0.7, 3.4, '#d9c0d4', '#fff0d6', seed + 50);
  for (let i = 0; i < 20; i++) { const a = rn(i * 3 + seed) * TAU, v = 0.9 + 2.3 * rn(i * 5 + seed), up = 3.6 + 2.6 * rn(i * 7 + seed), y = up * d - G * d * d; if (y < 0) continue; const p = at(v * d * Math.cos(a), y + 0.1, Math.sin(a) * v * d); fill(ctx, circ(p[0], p[1], (0.018 + 0.036 * rn(i * 11 + seed)) * k * clamp(d / 0.16)), i % 3 ? '#ffe3b6' : '#cfc6f0'); }
}
function nightLagoon(ctx, t) {
  const q = QK(), trip = TRIP(), V = nightView(t), S = 44 / 35, [bx, bz, ba] = L.inMetres(trip.at(t)), fa = E.back(seg(t, q.fire - 0.04, q.fire + 0.34)), flick2 = 0.92 + 0.08 * Math.sin(t * 13) * Math.sin(t * 7.7), fire = { X: bx - 0.7 * Math.cos(ba), Z: bz - 0.7 * Math.sin(ba), h: 1.6, a: clamp(fa) * flick2 }, up = Math.sin(V.pitch);
  const near = (X, Z, R = 9) => (fire.a ? fire.a * clamp(1.3 - Math.hypot(X - fire.X, Z - fire.Z) / R) : 0), items = [];
  const add = (X, Z, draw) => { const d = V.depth(X, 0.5, Z); if (d > 0.8) items.push([d, draw]); };
  for (const [X, Z] of [[0.75, -1.8], [4.3, -1.3], [7.9, -0.6], [11.4, 0.1]]) if (up < 0.94) add(X, Z, () => { ctx.save(); ctx.globalAlpha *= 1 - clamp((up - 0.82) / 0.12); L.arrowBoard(ctx, V, X, Z, step(near(X, Z, 8.2), 80)); ctx.restore(); });
  const one = shoved(t, q.rammed + 0.02), two = shoved(t, q.boats + 0.02);
  // two that go the right way: the first is thrown aside to the far left, the second is pushed on to the right
  const wait1 = Math.min(0, t - q.rammed) * -0.8, wait2 = Math.min(0, t - q.boats) * -0.7;
  [[3.95 + wait1 - 4.6 * one.push - 0.5 * one.d, -7.15 + 5.6 * one.push + 0.6 * one.d, Math.PI - 1.0 * one.push, one, 0, 0.42], [6.1 + wait2 + 5.2 * two.push + 1.2 * two.d, -7.3 + 1.2 * two.push, Math.PI + 0.7 * two.push, two, 1, 0.36], [-9.7, 3.6, 1.23, { roll: 0.04 * Math.sin(t), hop: 0, d: 0 }, 2, 0]].forEach(([X, Z, a, m, i, tip]) => add(X, Z, () => L.boat(ctx, V, X, Z, a, S, t, { ...L.OTHERS[i], light: [fire.X, 1.6, fire.Z], dark: 0.8 - 0.8 * near(X, Z, 9), roll: m.roll * 0.8 + 0.03 * Math.sin(t * 1.7 + i), pitch: 0.05 + tip * Math.exp(-2.2 * m.d) * Math.min(1, m.d * 9) * Math.cos(3.4 * m.d), y: m.hop })));
  add(bx, bz, () => {
    const bob = 0.02 * Math.sin(t * 5.3), B = L.boat(ctx, V, bx, bz, ba, S, t, { machine: 1, light: [bx, 3, bz - 3], dark: 0.5 - 0.22 * fire.a, pitch: 0.06 * (1 - up), roll: bob }), f = V.p(...B.at(-1.0, 0.72, 0)), k = f[2] * S;
    const low = 1 - clamp((up - 0.2) / 0.6); L.smoke(ctx, f[0], f[1], 1.0 * k, t, fire.a * low, -0.5 * Math.cos(ba)); L.flames(ctx, f[0], f[1], k * lerp(0.9, 1.45, low), t, clamp(fa, 0, 1.15), -0.16 * Math.cos(ba) * low);
  });
  L.lagoonNight(ctx, V, t, { fire, rings: L.LAPS * TAU, ringA: lerp(0.3, 0.55, up), mid: () => { items.sort((a, b) => b[0] - a[0]); for (const [, draw] of items) draw(); } });
  if (up < 0.6) for (const [X, n, seed] of REEDS) L.reeds(ctx, V, X, -12.7, n, step(near(X, -11, 9), 80), t, seed);
  spray(ctx, V, 1.5, -7.3, t - q.rammed - 0.01, 3); spray(ctx, V, 3.7, -7.2, t - q.boats - 0.01, 40);
  // the gauge comes up out of the water: one tick is ten percent, the float ends two ticks above the human players
  const rise = E.back(seg(t, q.still - 0.16, q.still + 0.44)) * (1 - ease(t, q.on - 0.9, 0.5, E.in)), leave = 1 - ease(t, q.on - 0.98, 0.3);
  if (rise > 0.02 && t < q.on) {
    const now = along(t, 0.5, [[q.scored - 0.15, q.about - q.scored + 0.2, HUMAN * 0.985], [q.twenty - 0.06, 0.75, HUMAN * 1.2]]) + 0.014 * Math.sin(t * 2.3), G = L.gauge(ctx, V, POLE[0], POLE[1], now, HUMAN, step(near(POLE[0], POLE[1], 20) * 1.2, 80), t, { glow: 1, rise, d: t - q.still + 0.16 });
    if (G.k > 0) { const a = ease(t, q.scored - 0.1, 0.35) * leave, x = G.mark[0] - 118, y = G.mark[1]; line(ctx, [G.mark, [lerp(G.mark[0], x + 18, a), y]], '#fff0d0', 6, { a, cap: 'butt' }); type(ctx, 'HUMAN PLAYERS', x, y + 15, { size: 42, font: 'sans', weight: 600, track: 0.1, col: '#fff0d0', align: 'right', a }); K.source(ctx, t, q.scored + 0.2, 'OPENAI, 2016', x - 214, 806, { size: 26, col: '#c9c4ea', a: leave });
      const b = ease(t, q.twenty - 0.08, 0.4, E.back); if (b > 0) { ctx.save(); ctx.translate(x + 2, y - 78); ctx.scale(b, b); type(ctx, 'ABOUT +20%', 0, 0, { size: 122, col: '#ffe3a8', align: 'right', a: leave, glow: L.haze('#0a0b2c', 0.64 * leave), glowR: 20 }); ctx.restore(); } }
  }
}
// ---------- on paper: the rings of the wake are the rosette ----------
const EMBER = (t) => { const q = QK(); return along(t, 0, [[q.winning - 0.07, 1.1, 74, E.outC]]) + 3 * Math.sin(t * 3.1) * ease(t, q.winning + 0.4, 0.5); };
let HOLE_OFF = false; // the transition draws the hole itself
function certificate(ctx, t) {
  const D = L.DIPLOMA; L.diploma(ctx, t);
  // it lies in the dark, only the middle of it has light
  ctx.drawImage(L.plate('4.36 dusk', 2520, 1700, (x) => { x.translate(300, 300); x.save(); x.translate(1010, 430); x.scale(1, 0.72); x.fillStyle = gradR(x, 0, 0, 1700, [0, rgba('#1b1550', 0)], [0.3, rgba('#1b1550', 0.06)], [0.56, rgba('#1b1550', 0.5)], [0.78, rgba('#15113f', 0.84)], [1, rgba('#0e0b30', 0.95)]); x.fillRect(-1700, -2400, 3400, 4800); K.speckR(x, 0, 0, 1350, 560, '#1b1550', 0.6); x.restore(); }), -300, -300);
  const r = EMBER(t); if (r > 1 && !HOLE_OFF) { const hole = L.emberHole(ctx, D.x, D.y, r, t, { heat: ease(t, QK().winning - 0.08, 0.5, E.sio) }); fill(ctx, hole, '#120d30'); clipTo(ctx, hole, () => wash(ctx, D.x, D.y, r * 1.1, '#ff9a4a', 0.5)); }
}
function experiment(ctx, t) {
  const q = QK(), D = L.DIPLOMA, turn = ease(t, q.paper - 0.1, 1.1, E.sio);
  if (turn < 1) { const down = ease(t, q.forever + 0.56, 0.3, (x) => x); if (down < 1) inGame(ctx, t); if (down > 0) L.layer(ctx, (c) => nightLagoon(c, t), down); }
  if (turn > 0) { const r = 1550 * turn; if (turn < 1) { clipTo(ctx, circ(D.x, D.y, r), () => certificate(ctx, t)); wire(ctx, circ(D.x, D.y, r), '#ffd99a', 12 * (1 - turn) + 2, 0.9); wash(ctx, D.x, D.y, r * 1.25, '#ff9a5a', 0.25 * (1 - turn), { core: 0.7 }); } else certificate(ctx, t); }
  shadeLow(ctx, turn > 0.5 ? 0.35 : 0.5);
}
// the glow eats through the paper; behind it is the round light on your bedroom wall
const glowToWall = { k: 'fn', lead: 0.45, dur: 1.35, fn(ctx, u, before, after, t) {
  HOLE_OFF = true; before(ctx); HOLE_OFF = false;
  const D = L.DIPLOMA, B = L.BEDROOM.spot, v = E.io(u), x = lerp(D.x, B[0], v), y = lerp(D.y, B[1], v), r = EMBER(t) * Math.exp(Math.log(2300 / 76) * E.sio(u) ** 1.15), hole = L.emberHole(ctx, x, y, r, t, { heat: 1 - 0.3 * u });
  const dark = 1 - E.sio(seg(u, 0, 0.3)); // the light on the wall comes up behind the hole
  clipTo(ctx, hole, () => { ctx.save(); ctx.translate(x - B[0], y - B[1]); after(ctx); ctx.restore(); if (dark > 0) fill(ctx, hole, rgba('#120d30', dark)); wash(ctx, x, y, r * 1.1, '#ff9a4a', 0.5 * (1 - v)); });
} };
shot({ id: '4.32', draw: experiment, out: glowToWall });

// =====================================================================================================================
// K · 4.37 · your bedroom: the shadow stands up, wakes, leans over you. Click: your raincoat
// =====================================================================================================================
const QL = times('4.37', (S, at) => { const b = at('4.38'); return { r: S.r('4.37'), lose: S.w('lose'), sleep: S.w('sleep'), machines: S.w('machines'), dont: S.w("don't"), wakes: S.w('wakes'), up: S.w('up'), hates: S.w('hates'), you: S.w('you', 1), youE: S.we('you', 1), boat: b.w('boat'), working: b.w('working'), night: b.w('night'), hospital: b.w('hospital'), end: S.r('5.01') }; });
const CLICK = () => Math.min(QL().hates + 0.48, QL().boat - 1.17); // on "you": then the coat has almost a second
function bedroomAt(ctx, t) {
  const q = QL(), click = CLICK(), lamp = ease(t, click, 0.1, (x) => x), up = ease(t, q.sleep - 0.1, q.dont - q.sleep + 0.35, E.sio), bend = ease(t, q.hates - 0.05, 0.42, E.io), z = 1 + 0.055 * ease(t, q.r, click - q.r) + 0.012 * shake(t, click, { f: 9, d: 9 });
  ctx.save(); ctx.translate(960, 560); ctx.scale(z, z); ctx.translate(-960, -560);
  L.bedroom(ctx, t, { warm: 1 - ease(t, q.r + 0.2, 1.1), lamp, shade: { up: 0.06 + 0.94 * up, bend, reach: ease(t, q.machines + 0.2, 1.1) * (0.7 + 0.3 * bend) }, slit: ease(t, q.wakes - 0.02, q.up - q.wakes + 0.1, E.outC) * (1 + 0.1 * bend), cower: bend * (1 - ease(t, click + 0.1, 0.5)), reachLamp: ease(t, click - 0.32, 0.3, E.outC) });
  ctx.restore(); shadeLow(ctx, 0.45);
}
// the circle of your lamp lies down on the floor of a hospital
const circleToFloor = { k: 'fn', lead: 0.5, dur: 1.08, fn(ctx, u, before, after, t) {
  const Z = 1.055, [px, py, pr] = [960 + (L.BEDROOM.pool[0] - 960) * Z, 560 + (L.BEDROOM.pool[1] - 560) * Z, L.BEDROOM.pool[2] * Z], C = L.CORRIDOR_END, V = view(corridorCam(t)), c = V.p(C.ring.X, 0, C.ring.Z), n = V.p(0, 0, C.ring.Z - C.ring.r), f = V.p(0, 0, C.ring.Z + C.ring.r);
  const v = E.io(seg(u, 0.02, 0.7)), x = lerp(px, c[0], v), y = lerp(py, (n[1] + f[1]) / 2, v), rx = lerp(pr, C.ring.r * c[2], v), ry = lerp(pr, Math.abs(n[1] - f[1]) / 2, v), q = ell(x, y, rx, ry), open = E.sio(seg(u, 0.5, 0.95)), lit = E.sio(seg(u, 0.08, 0.46));
  if (u < 0.5) { ctx.fillStyle = '#080a2c'; ctx.fillRect(-300, -300, 2520, 1700); ctx.save(); ctx.translate(x, y); ctx.scale(rx / pr, ry / pr); ctx.translate(-px, -py); before(ctx); ctx.restore(); } else after(ctx);
  // around the circle it gets dark, then the corridor comes out of the dark
  const dark = u < 0.5 ? E.sio(seg(u, 0.02, 0.34)) : 1 - E.sio(seg(u, 0.5, 0.9)); if (dark > 0) { ctx.save(); ctx.fillStyle = rgba('#080a2c', dark); ctx.beginPath(); ctx.rect(-900, -900, 3720, 2900); q(ctx); ctx.fill('evenodd'); ctx.restore(); }
  const a = u < 0.5 ? lit : 1 - open; if (a > 0) { ctx.save(); ctx.globalAlpha *= a; fill(ctx, q, gradR(ctx, x, y, rx, [0, '#fff4dc'], [0.7, '#ffdfae'], [1, '#ffcf92'])); wire(ctx, q, '#fff6e0', 4); ctx.restore(); }
} };
shot({ id: '4.37', draw: bedroomAt, out: circleToFloor });

// =====================================================================================================================
// L · 4.38 · the hospital at night, a small boat on its round, call lamps, nobody comes
// =====================================================================================================================
const corridorCam = (t) => { const C = L.CORRIDOR_END.cam, q = QL(), u = ease(t, q.boat - 0.4, q.end - q.boat - 0.15, E.sio); return { ...C, z: lerp(C.z - 1.5, C.z, u), y: lerp(C.y + 0.35, C.y, u), pitch: lerp(C.pitch + 0.035, C.pitch, u) }; };
function nightShift(ctx, t) {
  const q = QL(), C = L.CORRIDOR_END, d = t - q.end;
  L.corridor(ctx, t, { ...C, cam: corridorCam(t), boat: { ...C.boat, phase: C.boat.phase + d * C.boat.speed }, calls: L.callsAt(d) });
}
shot({ id: '4.38', pre: (R0, T) => R0['4.38'] - T.G('boat', 0, R0['4.38'] - 0.06) - 0.3, draw: nightShift, out: { k: 'cut' } });

export default (T) => {
  LOOK = looker(T);
  return timed(T, SHOTS);
};
