// Film 79 v2 · c05 WAY 3 · RACE AND WAR (K.01–K.12, BUILDER B2). Plan (docs/shots.md rows, docs/MOTION.md, BRIEF §3–§6):
// Shot 1 'K.01' EXPL (K.01–K.07), one night-ground world: the HUD cylinder grows into the CHAPTER SPIN (WAY 3 · Race and war) and returns
//   to the HUD · a TIMELINE: the SAFEGUARDS block pushes LAUNCH back (+ WEEKS) · the timeline becomes lane 4 of the RACE LANES, the
//   safeguard block is crushed (NO LAB HAS TIME) · the lanes shrink to a band, the exact UN quote rises word by word · the lanes return,
//   one ring slows and falls back (SLOW = LOSE) · the front ring jumps the SAFETY gates (ticks → skip arcs) · a wire into an abstract
//   WEAPON SYSTEM · LAUNCH-ON-GLITCH: SENSOR blip GLITCH → the ring reads ATTACK → alert screens light in a chain (RESPONSE).
//   carrier: PORTAL through the last alert screen → Shot 2.
// Shot 2 'K.08' SCENE (K.08–K.09): WOW · WAY 3 STREET 2050, night, the dark skyline, every window dark, crimson ALERT screens on both sides
//   (which side fired first), slow pull back and rise (scale) · the race lanes run along the skyline above the roofs (A RACE KILLS NO ONE).
//   carrier: IRIS through the front ring → Shot 3 (the cylinder sits where the ring was).
// Shot 3 'K.10' EXPL (K.10–K.11): the table, the players' seats edge closer to the cylinder (distance marks shrink) · two seats lift off
//   and become WASHINGTON and BEIJING, the arc (SUPERINTELLIGENCE TALKS), the incident channel (whom to call), the unsigned agreement rises.
//   carrier: PORTAL OUT (the agreement shrinks into a window screen of the dark street) → Shot 4.
// Shot 4 'K.12' MIX: the dark street, close on the window screen: the agreement, both signature lines empty (pulse crimson on "signed").
//   seam → c06 (D.01): IRIS out of the empty SEAL ring of the agreement into the chapter spin WAY 4 (scenes/c06.mjs).
// Seam c04 → c05: export IN_C05 = the `out` for c04's last shot (S.03): the HUD cylinder grows (a clone) into the big chapter cylinder, the
//   night ground opens in a circle around it. Without it (out 'cut') K.01 still starts with the cylinder growing out of the HUD corner.
// Wow: K.08. Hard accents: the skip arcs (K.05), the ATTACK flip (K.07). Anchors: rows and fenced phrases only.
import * as K from '../lib/f79_kit.mjs';
import * as Y from '../lib/f79_cyl.mjs';
import * as X from '../lib/f79_x2.mjs';
import * as B from '../lib/f79v2_b2.mjs';
import * as Wy from '../lib/f79_ways.mjs';
import { street50, look, alertScreen } from '../lib/f79_street50.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, cam3, aim, camK, project, CARM, AMBER, expoOut, expoIn, quartIO, sineIO } = K;
const { txt, serif, env, RISK, YOU, REST, SUB, PALE, CREAM } = B;
// ---------------------------------------------------------------- the chapter cylinder (grows out of the HUD cylinder, returns into it)
const CH = { x: 560, y: 440, r: 220 };
function chapterCyl(t, R, T) {
  const a = R['K.01'], g = quartIO(span(t, a - 1.0, a + .35)), back = quartIO(span(t, T.G('time', 0, a - .2) + .05, T.G('time', 0, a - .2) + .95));
  const [hx, hy, hr] = B.HUDCYL, u = g * (1 - back);
  // an arc on the way out and back (never a straight slide)
  const x = lerp(hx, CH.x, u), y = lerp(hy, CH.y, u) - Math.sin(Math.PI * u) * 40, r = Math.exp(lerp(Math.log(hr), Math.log(CH.r), u));
  return { x, y, r, u, on: g > 0 && back < 1 };
}
// the carrier for c04's last shot (S.03): use as its `out` (lead/dur fixed here so both sides agree)
export const IN_C05 = { k: 'fn', lead: 1.0, dur: 1.35, fn(ctx, u, dA, dB, t) {
  dA(ctx);
  const e = quartIO(u), c = IN_C05.cyl ? IN_C05.cyl(t) : { x: B.HUDCYL[0], y: B.HUDCYL[1], r: B.HUDCYL[2] };
  const rr = lerp(c.r * 1.25, Math.hypot(W, H) * 1.05, Math.pow(e, 1.6));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.arc(c.x, c.y, rr, 0, 7); ctx.clip(); dB(ctx); ctx.restore();
  if (e < .97) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = rgba('#b8c4f0', .5 * (1 - e)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(c.x, c.y, rr, 0, 7); ctx.stroke(); ctx.restore(); }
} };
// ---------------------------------------------------------------- the dark street (way 3) graded into a real worst case
const DARK_GRADE = { desat: .62, cold: .9, tint: '#2c3366' };
const WIN4 = (o) => o.mid?.[0]?.win?.[0], WIN7 = (o) => o.across?.win?.[0];
function darkStreet(ctx, t, cam, o = {}) {
  const L = look('dark'); let out = {};
  const al = o.alert ?? 1, chain = o.chain ?? 3;
  const post = [
    [16000, () => { alertScreen(ctx, t, 900, 470, 120, 80, al, { label: 'ALERT' }); }],
    [4200, () => { const w = WIN4(out); if (w && chain > 1) { alertScreen(ctx, t + .6, w[0], w[1], w[2], w[3], clamp(chain - 1) * al, { label: false }); K.carmGlow(ctx, w[0] + w[2] / 2, 668, 260, .12 * clamp(chain - 1)); } }],
    [2600, () => { const w = WIN7(out); if (w && chain > 2) { if (o.win7) o.win7(ctx, t, w); else alertScreen(ctx, t + 1.3, w[0], w[1], w[2], w[3], clamp(chain - 2) * al, { label: false });
      K.carmGlow(ctx, w[0] + w[2] / 2, 800, 520, .14 * clamp(chain - 2)); K.carmGlow(ctx, w[0] + w[2] / 2, w[1] + w[3] / 2, 300, .16 * clamp(chain - 2)); } }],
  ];
  out = street50(ctx, t, cam, L, { v: 'dark', alert: al, grade: DARK_GRADE, lamps: true, post,
    near: (c, tt, oo) => { out = oo; B.decay(c, tt, L, { seed: 31, pin: oo.pin }); }, focus: o.focus });
  return out;
}
export { darkStreet };
// the unsigned agreement as a full frame (night ground + the sheet); drawn with a plain ctx (also inside a window of the street)
const SHEET_S = .92;
function duskPlain(c, t) {
  c.fillStyle = K.lin(c, 0, 0, 0, H, [[0, '#060a24'], [.6, '#0b1238'], [1, '#121a4c']]); c.fillRect(-W, -H, W * 3, H * 3);
  c.fillStyle = K.rad(c, W / 2, H * .45, 900, [[0, rgba('#8a9ad8', .12)], [1, rgba('#8a9ad8', 0)]]); c.fillRect(-W, -H, W * 3, H * 3);
  c.strokeStyle = rgba('#8aa0e0', .07); c.lineWidth = 1; const off = (t * 6) % 60;
  for (let x = -60 + off; x < W + 60; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  for (let y = -60 + off * .5; y < H + 60; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
}
function docFrame(c, t, sig, k = 1) { duskPlain(c, t); c.save(); c.translate(W / 2, H / 2 + 4 * Math.sin(t * .5)); c.rotate(-.015 + .006 * Math.sin(t * .4)); c.scale(SHEET_S * k, SHEET_S * k); B.agreement(c, t, sig); c.restore(); }
// screen rect of the across house's upper-left window (card 2600 design coords) for a camera
const WIN_DOC = [1741, 430, 112, 88];
function winRect(cam) { const p = project(cam, 2600, WIN_DOC[0], WIN_DOC[1]); return p ? [p[0], p[1], WIN_DOC[2] * p[2], WIN_DOC[3] * p[2]] : [W / 2 - 60, H / 2 - 40, 120, 80]; }
export default function c05(T, R) {
  const r = (id) => R[id], G = (ph, row, n = 0) => T.G(ph, n, R[row] - .2);
  IN_C05.cyl = (t) => chapterCyl(t, R, T);
  // ================================================================ SHOT 1 · K.01–K.07 on the night ground
  const t1 = r('K.01'), t2 = r('K.02'), t3 = r('K.03'), t4 = r('K.04'), t5 = r('K.05'), t6 = r('K.06'), t7 = r('K.07'), t8 = r('K.08');
  const wSafe = G('safeguards', 'K.01'), wCost = G('cost', 'K.01'), wTime = G('time', 'K.01');
  const wReason = G('reason', 'K.02'), wNo = G('no', 'K.02'), wAny = G('any', 'K.02');
  const wPres = G('president', 'K.03'), wNat = G('Nations', 'K.03');
  const Q = [['Whoever', G('Whoever', 'K.03')], ['wins', G('wins', 'K.03')], ['super', G('super', 'K.03')], ['intelligence', G('intelligence', 'K.03')], ['wins.', G('wins', 'K.03', 1)]];
  const wSlow = G('slowing', 'K.04'), wLose = G('losing', 'K.04');
  const wSkip = G('skipped', 'K.05'), wWired = G('wired', 'K.06'), wWeap = G('weapons', 'K.06');
  const wGlitch = G('glitch', 'K.07'), wMist = G('mistaken', 'K.07'), wAtt = G('attack', 'K.07');
  // lanes layout over time: full (y0 340, gap 112) → a band at the top during the quote → full again → only the front lane during K.06–K.07
  const band = (t) => quartIO(span(t, t3 - .25, t3 + .6)) * (1 - quartIO(span(t, t4 - .2, t4 + .6)));
  const laneY = (t, i) => { const b = band(t), y0 = lerp(340, 168, b), gap = lerp(112, 34, b); return y0 + i * gap; };
  // ring progress along the lanes (treadmill: the lanes scroll, the rings jostle near the front)
  const FRONT = 1;
  const ringPos = (t, i) => { let p = [.56, .63, .58, .54][i] + .018 * Math.sin(t * 1.1 + i * 2.1) + .012 * Math.sin(t * 2.3 + i);
    if (i === 2) p -= .38 * expoOut(span(t, wSlow - .1, wSlow + 1.4));   // K.04: the ring that slows falls behind
    return p; };
  const ringCol = (t, i) => (i === 2 ? mixHex(RISK, REST, span(t, wSlow, wSlow + 1)) : RISK);
  const ringVel = (t, i) => (i === 2 ? 1 - span(t, wSlow - .1, wSlow + .8) * .9 : 1);
  // K.05: safety gates ride the treadmill toward the front ring and get jumped
  const GV = 420, gateX = (t, k) => 1560 + k * 210 - GV * Math.max(0, t - (t5 - .2)), FRX = lerp(260, 1660, .63);
  const gateHit = (k) => (t5 - .2) + (1560 + k * 210 - FRX) / GV;   // the time the gate passes the ring
  const K01 = {
    id: 'K.01',
    draw(ctx, t, s) {
      K.dusk(ctx, t, { glow: [W * .5, H * .42] });
      // the world camera: a slow breathing push, re-centred for the glitch chain
      const pushK = 1 + .025 * sineIO(span(t, t1, t8)) + .004 * Math.sin(t * .37), cx = lerp(W / 2, W / 2 + 60, quartIO(span(t, t7 - .4, t7 + .8)));
      const m = { k: pushK, e: W / 2 - cx * pushK, f: H / 2 - H / 2 * pushK };
      K.zoomed(m, () => {
        // ---- K.01: the timeline (TODAY ……… LAUNCH), the SAFEGUARDS block pushes LAUNCH back, + WEEKS
        const tlIn = span(t, wSafe - .45, wSafe + .25), tlOut = span(t, t2 - .2, t2 + .5);   // the timeline turns into lane 4
        const push = quartIO(span(t, wCost - .1, wCost + .6)), crush = expoIn(span(t, wReason, wAny + .1));
        const ty = lerp(800, laneY(t, 3), quartIO(span(t, t2 - .3, t2 + .5))), launchX = 1180 + 240 * push;
        if (tlIn > 0) K.scr(ctx, (c) => {
          const e = expoOut(tlIn); c.strokeStyle = rgba(CREAM, .7 * (1 - tlOut * .55)); c.lineWidth = 3; c.lineCap = 'round';
          c.beginPath(); c.moveTo(300, ty); c.lineTo(lerp(300, launchX, e), ty); c.stroke();
          if (tlOut < 1) { c.globalAlpha = 1 - tlOut; c.fillStyle = CREAM; c.beginPath(); c.arc(300, ty, 8, 0, 7); c.fill();
            c.fillStyle = YOU; c.beginPath(); c.moveTo(launchX, ty); c.lineTo(launchX, ty - 64); c.lineTo(launchX + 40, ty - 52); c.lineTo(launchX, ty - 40); c.fill(); c.globalAlpha = 1; }
        });
        txt(ctx, 'TODAY', 300, ty + 50, tlIn * (1 - tlOut), { size: 22, align: 'center', col: SUB });
        txt(ctx, 'LAUNCH', launchX, ty + 50, tlIn * (1 - tlOut), { size: 22, align: 'center', col: SUB });
        // the safeguard block: drops into the line on "safeguards", is crushed by the race (K.02)
        const bu = expoOut(span(t, wSafe - .15, wSafe + .45)), bw = 230 * (1 - crush);
        if (bu > 0 && bw > 2) K.scr(ctx, (c) => { const bx = 900 - 115 + 240 * push * 0, by = ty - 30 - (1 - bu) * 120; c.globalAlpha = clamp(bu * 2);
          c.fillStyle = rgba(YOU, .9); c.beginPath(); c.roundRect(bx + (230 - bw) / 2, by, bw, 60, 8); c.fill();
          if (bw > 150) K.glowText(c, 'SAFEGUARDS', bx + 115, by + 39, { size: 24, weight: 700, align: 'center', col: '#2a1606', glow: false }); });
        if (push > 0) { K.scr(ctx, (c) => { c.strokeStyle = rgba(YOU, .8 * (1 - tlOut)); c.lineWidth = 3; c.beginPath(); c.moveTo(1180, ty - 92); c.lineTo(1180, ty - 104); c.lineTo(1180 + 240 * push, ty - 104); c.lineTo(1180 + 240 * push, ty - 92); c.stroke(); });
          txt(ctx, '+ WEEKS', 1300, ty - 122, span(t, wTime - .1, wTime + .4) * (1 - tlOut), { size: 30, align: 'center' }); }
        // ---- K.02–K.07: the race lanes (lane 4 is the old timeline)
        const lu = (i) => (i === 3 ? span(t, t2 - .1, t2 + .5) : span(t, t2 + i * .1, t2 + .7 + i * .1)) * (1 - (i === FRONT ? 0 : span(t, t6 - .3 + i * .06, t6 + .35 + i * .06)));
        const frontY = (t) => lerp(laneY(t, FRONT), 430, quartIO(span(t, t6 - .3, t6 + .6)));
        let front = null;
        for (let i = 0; i < 4; i++) { const u = lu(i); if (u <= 0) continue;
          const y = i === FRONT ? frontY(t) : laneY(t, i), band01 = band(t);
          const hop = i === FRONT ? Math.max(0, ...[0, 1, 2, 3].map((k) => Math.sin(Math.PI * span(t, gateHit(k) - .22, gateHit(k) + .22)))) : 0;
          const dim = i === FRONT || t < t5 - .3 ? 1 : 1 - .6 * span(t, t5 - .3, t5 + .3);
          const got = B.lanes(ctx, t, { n: 1, y0: y, gap: 112, u, r: lerp(24, 10, band01), a: dim, pos: () => ringPos(t, i), col: () => ringCol(t, i), vel: () => ringVel(t, i) * (1 - band01 * .5), dy: () => hop * 78 });
          if (i === FRONT && got[0]) front = got[0];
        }
        IN_LANE.front = front;
        txt(ctx, 'NO LAB HAS TIME', 1660, laneY(t, 0) - 52, env(t, wNo - .1, t3 - .1, .5, .4), { size: 28, align: 'right' });
        txt(ctx, 'SLOW = LOSE', lerp(260, 1660, ringPos(t, 2)), laneY(t, 2) - 44, env(t, wLose - .15, t5 - .1, .5, .4), { size: 30, align: 'center' });
        // ---- K.05: the safety gates on the front lane
        if (t > t5 - .3 && t < t7 + .2) { const gy = frontY(t), gu = span(t, t5 - .3, t5 + .2) * (1 - span(t, t6 + .1, t6 + .6));
          B.gates(ctx, t, { xs: [0, 1, 2, 3].map((k) => gateX(t, k)), y: gy, u: gu, labels: ['TEST', 'RED TEAM', 'AUDIT', 'REVIEW'], skip: (k) => span(t, gateHit(k) - .2, gateHit(k) + .3) });
          txt(ctx, 'SAFETY STEPS', 260, gy - 70, env(t, t5 - .1, t6 + .3, .5, .4), { size: 24, col: SUB }); }
        // ---- K.06: the front ring is wired into an abstract WEAPON SYSTEM
        const fx = lerp(260, 1660, ringPos(t, FRONT)), fy = frontY(t);
        const wu = span(t, wWired - .2, wWired + .5), bx = 1440, byy = 640;
        B.weaponBlock(ctx, t, bx, byy, 300, 200, span(t, t6 - .1, t6 + .5), span(t, wWeap - .1, wWeap + .4));
        if (wu > 0) K.scr(ctx, (c) => { const pts = []; for (let k = 0; k <= 30; k++) { const v = k / 30; pts.push([lerp(fx + 26, bx - 150, v), lerp(fy, byy - 40, v) + Math.sin(Math.PI * v) * 70]); }
          c.strokeStyle = rgba(RISK, .85); c.lineWidth = 4; c.lineCap = 'round'; K.strokeIn(c, pts, expoOut(wu)); });
        // ---- K.07: launch-on-glitch: SENSOR blip → the ring reads ATTACK → alert screens light in a chain (RESPONSE)
        const su = span(t, t7 - .2, t7 + .5), gl = K.bump(t, wGlitch - .1, 1.0) + .25 * span(t, wGlitch + .9, wGlitch + 1.2);
        B.sensor(ctx, t, 420, 640, su, Math.min(1, gl));
        const du = span(t, wGlitch + .1, wGlitch + .6);
        if (du > 0) K.scr(ctx, (c) => { c.strokeStyle = rgba(PALE, .8); c.lineWidth = 3; c.setLineDash([8, 10]); c.lineDashOffset = -t * 40; K.strokeIn(c, [[570, 620], [fx - 40, fy + 20]], expoOut(du)); c.setLineDash([]); });
        const q1 = env(t, wGlitch + .3, wMist + .25, .4, .3), q2 = span(t, wAtt - .25, wAtt + .2);
        txt(ctx, 'ATTACK?', fx, fy - 64, q1, { size: 30, align: 'center' });
        txt(ctx, 'ATTACK', fx, fy - 64, q2 * (1 - span(t, t8 + .4, t8 + .8)), { size: 30, align: 'center', col: '#ff6b86' });
        // ---- K.03: the exact wording, word by word on the voice; it sinks before K.04
        const qOut = t4 - .35, qa = env(t, wPres - .25, qOut + .4, .5, .4);
        txt(ctx, 'DONALD TRUMP · US PRESIDENT', W / 2, 400, qa, { size: 26, align: 'center', col: SUB });
        if (t > t3 && t < t4 + .2) { let tot = 0; for (const [w] of Q) tot += K.measure(w + ' ', 84, true); let xx = W / 2 - tot / 2;
          serif(ctx, '\u201c', xx - 44, 556, 120, env(t, Q[0][1] - .3, qOut + .4, .4, .4), { col: '#ff6b86' });
          for (const [w, t0] of Q) { serif(ctx, w, xx, 560, 84, env(t, t0 - .08, qOut + .4, .45, .4)); xx += K.measure(w + ' ', 84, true); } }
        txt(ctx, 'UN GENERAL ASSEMBLY · 22 SEPT 2026', W / 2, 650, env(t, wNat - .1, qOut + .4, .5, .4), { size: 24, align: 'center', col: SUB });
        const chainK = 5 * span(t, wAtt - .15, wAtt + .25);
        B.alertChain(ctx, t, CHAIN, chainK, 150, 100); B.alertChain(ctx, t + 1.1, [FINAL.slice(0, 2)], chainK - 4, FINAL[2], FINAL[3]);
        txt(ctx, 'RESPONSE', 1560, 420, span(t, wAtt + .3, wAtt + .8), { size: 24, align: 'center', col: SUB });
      });
      // ---- the chapter spin (screen space): the HUD cylinder's clone, WAY 3 · Race and war
      const cc = chapterCyl(t, R, T);
      if (cc.on) { const rot = B.hudRot(t, R); K.scr(ctx, (c) => Y.cylinder(c, t, cc.x, cc.y, cc.r, { rot: rot.a, spd: rot.v, loaded: 0, glow: .8 })); }
      const WC = Wy.cards(T, R)[2]; Wy.cardText(ctx, t, 2, WC.txt, WC.txtOut);   // the chapter card WAY 3 OF 4 · Race and war (lib/f79_ways.mjs)
    },
    out: { k: 'fn', lead: .7, dur: 2.9, fn: (ctx, u, dA, dB) => B.portalLin(ctx, u, lastScreen(), dA, dB) },
  };
  // the chain of alert screens (world coords inside the zoom m); the last one is the portal into the street
  const CHAIN = [[1330, 300], [1500, 330], [1680, 290], [1800, 170]], FINAL = [1560, 140, 220, 146];
  const lastScreen = () => { const t = t8 - .7, pushK = 1 + .025 * sineIO(span(t, t1, t8)) + .004 * Math.sin(t * .37), cx = W / 2 + 60, m = { k: pushK, e: W / 2 - cx * pushK, f: H / 2 - H / 2 * pushK };
    const [x, y, w, h] = FINAL; return [m.e + (x - w / 2) * m.k, m.f + (y - h / 2) * m.k, w * m.k, h * m.k]; };
  // ================================================================ SHOT 2 · WAY 3 STREET 2050 (wow K.08 · K.09 lanes over the roofs)
  const camS2 = (t) => camK(t, [
    [t8 - .5, cam3({ z: 1150, y: -40 })],
    [t8 + 3.6, cam3({ z: -520, y: -150, x: 40 }), 's'],
    [r('K.09') + .4, cam3({ z: -620, y: -230, x: 30 })],
    [r('K.10') + .2, cam3({ z: -660, y: -260, x: 10 })],
  ], .7);
  const SKY_LANES = (t) => { const k9 = r('K.09'); return { u: span(t, k9 - .3, k9 + .6), y0: 150, gap: 62 }; };
  const skyRing = (t, i) => .5 + [.12, .2, .05][i] + .02 * Math.sin(t * 1.3 + i * 2);
  const K08 = {
    id: 'K.08',
    draw(ctx, t, s) {
      const cam = camS2(t), wow = span(t, t8, t8 + 3);
      darkStreet(ctx, t, cam, { alert: .9 + .1 * Math.sin(t * 2), chain: lerp(1, 3, span(t, t8 + .3, t8 + 1.6)) });
      B.nightHaze(ctx, 540, 720, .18 * wow);
      // K.09: three race lanes run along the skyline above the roofs
      const L9 = SKY_LANES(t); if (L9.u > 0) {
        const got = B.lanes(ctx, t, { n: 3, x0: 360, x1: 1560, y0: L9.y0, gap: L9.gap, u: L9.u, r: 14, pos: (i) => skyRing(t, i), col: () => RISK });
        SKY.front = got[1] || null;
        txt(ctx, 'A RACE KILLS NO ONE', 960, 96, env(t, G('kills', 'K.09') - .3, r('K.10') + .2, .5, .4), { size: 30, align: 'center' });
      }
    },
    out: { k: 'iris', c: () => { const f = SKY.at(r('K.10') - .65); return [f[0], f[1], 18]; }, lead: .65, dur: 1.4, pushA: .5, rim: '#ffb8c6' },
  };
  const SKY = { front: null, at: (t) => [lerp(360, 1560, skyRing(t, 1)), SKY_LANES(t).y0 + SKY_LANES(t).gap] };
  // ================================================================ SHOT 3 · the table (K.10) → the talks (K.11) → the agreement
  const t10 = r('K.10'), t11 = r('K.11'), t12 = r('K.12');
  const wWash = G('Washington', 'K.11'), wBei = G('Beijing', 'K.11'), wTalks = G('talks', 'K.11'), wSI = G('superintelligence', 'K.11'), wAgreed = G('agreed', 'K.11'), wGl2 = G('glitch', 'K.11'), wAtt2 = G('attack', 'K.11');
  const TB = { x: W / 2, y: H / 2 + 10 }, SP = B.seatPos();
  const K10 = {
    id: 'K.10',
    draw(ctx, t, s) {
      K.dusk(ctx, t, { glow: [W * .5, H * .5] });
      // the table recedes (down and small) while two player seats become the capitals
      const away = quartIO(span(t, wWash - .9, wWash + .5)), tk = lerp(1, .55, away), tY = lerp(TB.y, H + 120, away) + 420 * quartIO(span(t, t12 - 2.2, t12 - 1.2));
      const ex = span(t, t12 - 2.2, t12 - 1.6);   // the talks graphic exits before the push into the agreement
      const m = { k: tk * (1 + .02 * sineIO(span(t, t10, t11))), e: 0, f: 0 }; m.e = TB.x - TB.x * m.k; m.f = tY - TB.y * m.k;
      const toS = (x, y) => [m.e + (TB.x + x) * m.k, m.f + (TB.y + y) * m.k];
      const close = quartIO(span(t, G('close', 'K.10') - .6, G('close', 'K.10') + .5));
      K.zoomed(m, () => {
        X.table(ctx, t, { x: TB.x, y: TB.y, felt: 1, seats: 1, lit: () => .5 });
        K.scr(ctx, (c) => {
          const cyl = [TB.x, TB.y];
          SP.players.forEach(([px, py], k) => { if ((k === 0 || k === 2) && away > .02) return; const x = lerp(px, -460, close), y = lerp(py, py * .6, close), [sx, sy] = [TB.x + x, TB.y + y];
            // distance marks: a dashed line with end ticks from the seat to the cylinder, shrinking
            c.strokeStyle = rgba(PALE, .55 * (1 - away)); c.lineWidth = 2; c.setLineDash([6, 8]); c.beginPath(); c.moveTo(sx + 40, sy); c.lineTo(cyl[0] - 110, cyl[1] + (sy - cyl[1]) * .3); c.stroke(); c.setLineDash([]);
            B.seat(c, sx, sy, '#0a0d24', 1, .25 * close, PALE); });
          Y.cylinder(c, t, cyl[0], cyl[1], 92, { rot: .03 * (t - t10), tilt: .5, loaded: 0, glow: .7 });
        });
      });
      // the two seats that leave the table: k 0 → WASHINGTON (left), k 2 → BEIJING (right)
      const CAP = [[520, 520], [1400, 520]];
      [0, 2].forEach((k, j) => { const [px, py] = SP.players[k], x = lerp(px, -460, close), y = lerp(py, py * .6, close), s0 = toS(x, y);
        const fly = quartIO(span(t, wWash - .9 + j * .25, wWash + .3 + j * .25)), sx = lerp(s0[0], CAP[j][0], fly), sy = lerp(s0[1], CAP[j][1], fly) - Math.sin(Math.PI * fly) * 90;
        if (fly < 1) K.scr(ctx, (c) => B.seat(c, sx, sy, '#0a0d24', 1, .25 * close * (1 - fly), PALE, lerp(m.k, .5, fly)));
        if (fly > .6) B.capital(ctx, t, CAP[j][0], CAP[j][1], j ? 'BEIJING' : 'WASHINGTON', span(t, (j ? wBei : wWash) - .2, (j ? wBei : wWash) + .5) * (1 - span(t, t12 - 2.2, t12 - 1.6)));
      });
      // the arc: talks, then the incident channel; the agreement rises from its top and the camera pushes into it
      const zin = quartIO(span(t, t12 - 1.6, t12 - .5)), docU = expoOut(span(t, t12 - 1.95, t12 - .95));
      const mz = { k: Math.exp(lerp(0, Math.log(1 / .32), zin)), e: 0, f: 0 }, dc = [W / 2, 360]; mz.e = lerp(0, W / 2 - dc[0] * mz.k, zin); mz.f = lerp(0, H / 2 - dc[1] * mz.k, zin);
      K.zoomed(mz, () => {
        B.talksArc(ctx, t, { a: CAP[0], b: CAP[1], lift: 230, u: span(t, wTalks - .4, wTalks + .6) * (1 - ex), ch: span(t, wAgreed - .2, wAgreed + .6) * (1 - ex) });
        txt(ctx, 'SUPERINTELLIGENCE TALKS', 960, 300, span(t, wSI - .2, wSI + .4) * (1 - ex), { size: 30, align: 'center' });
        txt(ctx, 'INCIDENT CHANNEL · WHOM TO CALL', 960, 640, span(t, wAgreed - .1, wAgreed + .5) * (1 - ex), { size: 26, align: 'center', col: '#ffd9a8' });
        const gl = K.bump(t, wGl2 - .2, 1.6); if (gl > 0) K.scr(ctx, (c) => { alertScreen(c, t, 960 - 45, 560 - 30, 90, 60, gl, { label: false }); });
        txt(ctx, '24 SEPT 2026: TALKS + CHANNEL · 18–19 NOV: EXPANDED', 960, 720, span(t, wAtt2 - .6, wAtt2) * (1 - ex), { size: 22, align: 'center', col: SUB });
        if (docU > 0) K.scr(ctx, (c) => { c.save(); c.translate(dc[0], lerp(560, dc[1], docU) + 4 * Math.sin(t * .5) * .32); c.scale(.32 * SHEET_S * docU, .32 * SHEET_S * docU); c.rotate(-.015 + .006 * Math.sin(t * .4)); B.agreement(c, t, 0); c.restore(); });
      });
      B.src(ctx, 'WHITE HOUSE · AL JAZEERA 26 SEPT 2026 · APEC SHENZHEN', span(t, wWash, wWash + .6) * (1 - span(t, t12 - 1.8, t12 - 1.3)));
      // the last frames: exactly the agreement frame that the window of the next shot shows
      if (zin >= 1) K.scr(ctx, (c) => docFrame(c, t, 0));
    },
    out: { k: 'fn', lead: .5, dur: 2.3, fn: (ctx, u, dA, dB, t) => B.portalOut(ctx, u, winRect(camS4(t)), dA, dB, { rim: '#ff8aa0', lin: true }) },
  };
  // ================================================================ SHOT 4 · K.12 the window screen in the dark street: nothing is signed
  const camS4 = (t) => camK(t, [
    [t12 - .25, aim(2600, WIN_DOC[0] + 56, WIN_DOC[1] + 44, 3.4, W * .5, H * .44)],
    [r('D.01') + .6, aim(2600, WIN_DOC[0] + 30, WIN_DOC[1] + 120, 2.1, W * .56, H * .42)],
  ], .5);
  const K12 = {
    id: 'K.12',
    draw(ctx, t, s) {
      const cam = camS4(t), sig = span(t, G('signed', 'K.12') - .1, G('signed', 'K.12') + .4);
      darkStreet(ctx, t, cam, { alert: 1, chain: 3, win7: (c, tt, w) => {
        // the window is a screen: the agreement frame cover-fitted, a crimson rim (an alert screen showing the document)
        const [x, y, ww, wh] = WIN_DOC, k = Math.max(ww / W, wh / H);
        c.save(); c.beginPath(); c.rect(x, y, ww, wh); c.clip(); c.translate(x + ww / 2 - W / 2 * k, y + wh / 2 - H / 2 * k); c.scale(k, k); docFrame(c, tt, sig); c.restore();
        c.strokeStyle = rgba(CARM.hot, .85); c.lineWidth = 2.5; c.strokeRect(x - 1, y - 1, ww + 2, wh + 2);
      } });
      txt(ctx, 'NOTHING SIGNED', W * .5, H * .44 + winRect(cam)[3] / 2 + 70, env(t, G('Nothing', 'K.12') - .1, r('D.01') + .3, .5, .4), { size: 30, align: 'center' });
    },
    out: { k: 'iris', c: (t) => sealScr(t), lead: .35, dur: 1.3, pushA: .4, rim: '#b8c4f0' },
  };
  // the seal ring of the agreement in the window (screen coords of shot 4)
  const sealScr = (t) => { const [rx, ry, rw, rh] = winRect(camS4(t)), k = Math.max(rw / W, rh / H), [sx, sy, sr] = B.sealLocal(), f = SHEET_S;
    return [rx + rw / 2 + sx * f * k, ry + rh / 2 + (sy * f + 4 * Math.sin(t * .5)) * k, Math.max(6, sr * f * k)]; };
  return [K01, K08, K10, K12];
}
const IN_LANE = { front: null };
