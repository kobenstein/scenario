// Film 105 · c02 HOOK after the clip (H.06–H.21).
// S6  'H.06' YOUR MONEY: night room, you by the window, the phone glows (the clip K1 shrank into this window) · H.07 the phone grows: a
//     bank app, PAYCHECK + 2,840.00 · H.08 SAVINGS 12,480.00 · H.09 a vault with cash: struck, NOT CASH IN A VAULT · H.10 the bank's
//     computer: a ledger, your row lights: YOUR NAME 12,480.00              carrier: PORTAL into your row → the street
// S11 'H.11' THE STREET OF THREE BANKS: IS HE RIGHT? (three question marks) · H.12 NOT WEAK · H.13 SAFE ✓ WELL REGULATED ✓ · H.14 your coin
//     splits into the three banks anyway · H.15 the horizon turns cyan: A NEW KIND OF DANGER      carrier: IRIS out of the cyan glow →
// S16 'H.16' NOT THIS: card ROBBERY (struck) · H.17 card CRASH (struck) · H.18 the machine disc grows a branching attack web, a small
//     person cannot follow it: DESIGNED BY A MACHINE                          carrier: PULL back: the web hangs in the sky over the street →
// S19 'H.19' HIS PLAN: gold threads from you to the three banks · H.20 a gold ring closes round you: PROTECTS A SAVER · H.21 a golden
//     crack runs down the middle bank: THE BANK: NOT PROTECTED                carrier: IRIS out of the crack → act 1
import * as K from '../lib/f105_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, expoOut, big, caps, GOLD, CYAN, STEEL, AMBER, INK, zoomAt, env } = K;

// a branching attack web (deterministic tree): segments [x0, y0, x1, y1, depth, u0]
const WEB = (() => { const r = K.prng(105), out = []; const grow = (x, y, ang, len, d, u0) => { if (d > 6) return; const x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len; out.push([x, y, x1, y1, d, u0]); const n = d < 2 ? 3 : 2; for (let i = 0; i < n; i++) grow(x1, y1, ang + (r() - .5) * 1.5, len * (.62 + r() * .2), d + 1, u0 + .13 + r() * .03); }; for (let i = 0; i < 7; i++) grow(0, 0, i / 7 * Math.PI * 2 + .3, 150, 0, i * .02); return out; })();
export function attackWeb(ctx, x, y, s, t, u, a = 1) {
  if (u <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const [x0, y0, x1, y1, d, u0] of WEB) { const k = clamp((u - u0) / .14); if (k <= 0) continue; ctx.strokeStyle = rgba(d > 4 ? CYAN.core : CYAN.body, .75 - d * .08 + .15 * Math.sin(t * 3 + d + x0)); ctx.lineWidth = Math.max(1, 4.2 - d * .55) * s; ctx.beginPath(); ctx.moveTo(x + x0 * s, y + y0 * s); ctx.lineTo(x + lerp(x0, x1, k) * s, y + lerp(y0, y1, k) * s); ctx.stroke();
    if (k >= 1 && d >= 5) { ctx.fillStyle = rgba(CYAN.core, .8); ctx.fillRect(x + x1 * s - 2, y + y1 * s - 2, 4, 4); } }
  ctx.restore();
}
// the night room: wall, window (the clip of K1 shrank into it), lamp; you by the window with the phone
const WIN = [1100, 200, 560, 315];
export function room(ctx, t, o = {}) {
  ctx.fillStyle = K.lin(ctx, 0, 0, W, H, [[0, '#0c1442'], [1, '#070b28']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  const [x, y, w, h] = WIN; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = K.lin(ctx, 0, y, 0, y + h, [[0, '#060a2a'], [1, '#1a2f7c']]); ctx.fillRect(x, y, w, h); K.stars(ctx, 61, 40, t, [x, y, w, h * .6], .9);
  ctx.translate(0, 0); K.skyline(ctx, y + h + 10, t, 8); ctx.restore();
  ctx.strokeStyle = '#1d2a66'; ctx.lineWidth = 16; ctx.strokeRect(x, y, w, h); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
  ctx.fillStyle = '#121a4c'; ctx.fillRect(x - 30, y + h + 8, w + 60, 14);
  K.halo(ctx, 330, 300, 380, .28, AMBER.base, AMBER.lit);   // a lamp left
  ctx.fillStyle = '#1a2560'; ctx.fillRect(316, 300, 28, 560); ctx.fillStyle = rgba(AMBER.lit, .8); ctx.beginPath(); ctx.moveTo(270, 300); ctx.lineTo(390, 300); ctx.lineTo(360, 230); ctx.lineTo(300, 230); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.lin(ctx, 0, 860, 0, H, [[0, '#0e1747'], [1, '#060a24']]); ctx.fillRect(-W, 860, W * 3, H);
  const yx = o.youX ?? 800; K.halo(ctx, yx + 46, 600, 130, .45 * (o.glow ?? 1), '#6f8fff', '#cfe0ff');
  K.du(ctx, yx, 868, 330, { pose: 'hold', dir: 1, look: .1, light: 1, back: .3 });
  ctx.fillStyle = rgba('#cfe0ff', .9 * (o.glow ?? 1)); ctx.save(); ctx.translate(yx + 52, 604); ctx.rotate(-.5); ctx.fillRect(-10, -16, 20, 32); ctx.restore();
}
export default async function c02(Tm, R) {
  // ================================================================ S6 YOUR MONEY → THE BANK'S COMPUTER
  const LG = { x: 1010, y: 160, w: 680, rows: 9, hi: 4 };
  const rowRect = () => [LG.x + 12, LG.y + 70 + LG.hi * 54 - 6, LG.w - 24, 48];
  const S6 = { id: 'H.06', out: { k: 'portal', lead: .3, dur: 1.2, ease: sineIO, fadeFrom: .05, fadeTo: .45, win: rowRect() },
    draw(ctx, t, s) {
      const t6 = s.r('H.06'), t7 = s.r('H.07'), t8 = s.r('H.08'), t9 = s.r('H.09'), t10 = s.r('H.10');
      const z = 1 + .14 * sineIO(span(t, t7 - .3, t7 + 1.2)) - .1 * sineIO(span(t, t9 - .3, t9 + .6));
      ctx.save(); zoomAt(ctx, z, 820, 560); room(ctx, t, { glow: .6 + .4 * span(t, t6 - .3, t6 + .5) }); ctx.restore();
      const dim = span(t, t9 - .4, t9 + .3); if (dim > 0) { ctx.fillStyle = rgba('#050826', .62 * dim); ctx.fillRect(-W, -H, W * 3, H * 3); }
      // the phone (H.07–H.08), out when the vault comes
      const pu = span(t, t7 - .45, t7 + .25), pOut = sineIO(span(t, t9 - .3, t9 + .4));
      if (pu > 0 && pOut < 1) {
        const y = 520 + (1 - expoOut(pu)) * 600 + pOut * 700;
        K.phone(ctx, t, { x: 1330, y, h: 700, rot: -.03 }, (c, w, h) => {
          c.fillStyle = '#101a48'; c.fillRect(0, 0, w, h);
          caps(c, 'BALANCE', 40, 120, 1, { size: 22, col: INK.sub, spacing: .2 }); K.T(c, '15,320.00', 40, 196, { size: 64, serif: true, col: P.cream });
          c.fillStyle = rgba(INK.sub, .25); c.fillRect(40, 236, w - 80, 2);
          const row = (label, val, yy, u, col) => { if (u <= 0) return; c.save(); c.globalAlpha *= clamp(u * 2); c.translate((1 - expoOut(u)) * 80, 0); c.fillStyle = rgba('#24346f', .9); c.beginPath(); c.roundRect(28, yy - 52, w - 56, 92, 14); c.fill();
            caps(c, label, 52, yy - 14, 1, { size: 20, col: INK.sub, spacing: .16 }); K.T(c, val, 52, yy + 26, { size: 36, weight: 600, col }); c.restore(); };
          row('PAYCHECK', '+ 2,840.00', 340, span(t, t7 - .15, t7 + .45), GOLD.lit);
          row('SAVINGS', '12,480.00', 460, span(t, t8 - .15, t8 + .45), P.cream);
        });
      }
      // the vault (H.09): a round door, open, cash inside; struck
      const vu = span(t, t9 - .3, t9 + .4), vOut = sineIO(span(t, t10 - .4, t10 + .3));
      if (vu > 0 && vOut < 1) {
        ctx.save(); ctx.globalAlpha *= clamp(vu * 2) * (1 - vOut); ctx.translate(-vOut * 300, (1 - expoOut(vu)) * 60);
        const cx = 640, cy = 450, r = 230;
        ctx.fillStyle = '#0a0f30'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
        for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const x = cx - 150 + j * 78, y = cy + 40 - i * 46; ctx.fillStyle = '#9fb98a'; ctx.fillRect(x, y, 66, 40); ctx.fillStyle = '#6d8a5c'; ctx.fillRect(x + 26, y, 14, 40); }
        ctx.strokeStyle = '#8fa2d8'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
        ctx.fillStyle = K.lin(ctx, cx + r, 0, cx + r + 120, 0, [[0, '#6f83c4'], [1, '#2a3a7a']]); ctx.beginPath(); ctx.ellipse(cx + r + 30, cy, 60, r * .95, 0, 0, 7); ctx.fill();
        Q.strike(ctx, cx - r * .8, cy - r * .55, cx + r * .8, cy + r * .55, span(t, t9 + .5, t9 + 1.1), { col: P.cream, lw: 12 });
        ctx.restore();
        K.label(ctx, 'NOT CASH IN A VAULT', 640, 790, vu * (1 - vOut), { size: 34 });
      }
      // the bank's computer (H.10): the ledger, your row lights
      const lu = span(t, t10 - .35, t10 + .5);
      if (lu > 0) {
        ctx.save(); ctx.translate((1 - expoOut(lu)) * 260, 0);
        K.ledger(ctx, t, { ...LG, u: lu, hu: span(t, t10 + .5, t10 + 1.1), head: "THE BANK'S COMPUTER" });
        ctx.restore();
        K.label(ctx, "A NUMBER ON A BANK'S COMPUTER", 1350, 800, span(t, t10 + .3, t10 + .9), { size: 30, col: GOLD.lit });
      }
    } };

  // ================================================================ S11 THE STREET OF THREE BANKS
  const HZ = [960, 640];
  const S11 = { id: 'H.11', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .5, rim: CYAN.core, flare: ['#d8f7ff', CYAN.core], c: [HZ[0], HZ[1] - 40, 60] },
    draw(ctx, t, s) {
      const t11 = s.r('H.11'), t12 = s.r('H.12'), t13 = s.r('H.13'), t14 = s.r('H.14'), t15 = s.r('H.15'), tSave = s.w('save', 0, t11 + 3.4), tWell = s.w('well', 0, t13 + 1.2);
      const cam = { x: K.drift(t, 6, 1) - 30 * sineIO(span(t, s.a, s.b)), y: K.drift(t, 3, 2), z: 1.03 + .03 * sineIO(span(t, s.a, s.b)), fx: 960, fy: 640 };
      const firm = span(t, t12 - .2, t12 + .6), hz = span(t, t15 - .3, t15 + 1.6);
      const banks = [0, 1, 2].map((i) => ({ lit: .4 + .4 * firm - .15 * hz, glow: .5 + .4 * firm, door: env(t, t14 + .6 + i * .15, t14 + 1.6 + i * .15, .25, .5) }));
      K.street(ctx, t, { cam, banks, you: { x: 250, y: 905, h: 150, pose: span(t, t14 - .1, t14 + .3) > 0 && t < t14 + 1.4 ? 'point' : 'stand', look: .25 }, horizon: hz,
        after(c, geo) {
          // your coin (H.11), it splits into the three banks (H.14)
          const cu = span(t, s.a - .2, s.a + .4), sp = span(t, t14 + .1, t14 + 1.3);
          if (sp <= 0) { K.halo(c, 300, 742, 50, .6 * cu, GOLD.base, GOLD.core); Q.coin(c, 300, 742, 20, { a: cu }); }
          else for (let i = 0; i < 3; i++) { const k = sineIO(span(sp, i * .1, .7 + i * .1)), g = geo[i]; if (!g) continue; const tx = g.door[0] + g.door[2] / 2, ty = g.door[1] + g.door[3] * .6, x = lerp(300, tx, k), y = lerp(742, ty, k) - Math.sin(Math.PI * k) * (120 + i * 30); if (k < 1) { K.halo(c, x, y, 40, .5, GOLD.base, GOLD.core); Q.coin(c, x, y, 16 - 4 * k, { a: 1 - span(k, .85, 1) }); } }
          // question marks over the banks (H.11), ticks under them (H.13)
          geo.forEach((g, i) => { if (!g) return; const qu = env(t, tSave - .2 + i * .12, t12 - .1, .3, .3); K.T(c, '?', g.cx, g.yP - 40, { size: 110, serif: true, col: GOLD.lit, align: 'center', a: qu });
            const tk = span(t, t13 + .1 + i * .12, t13 + .6 + i * .12) * (1 - span(t, t15 - .3, t15)); Q.tick(c, g.cx, g.yP - 52, 56, tk); });
        } });
      big(ctx, 'Is he right?', 960, 210, 96, env(t, t11 - .1, t12 - .1, .4, .3), { align: 'center' });
      caps(ctx, 'WOULD 3 BANKS SAVE YOU?', 960, 286, env(t, tSave - .3, t12 - .1, .4, .3), { size: 30, col: GOLD.lit, align: 'center', spacing: .2 });
      big(ctx, 'Not weak', 960, 220, 96, env(t, t12 - .05, t13 - .1, .4, .3), { align: 'center' });
      const wS = K.capsW('SAFE', 40, .22), wR = K.capsW('WELL REGULATED', 40, .22), x0 = 960 - (wS + wR + 170) / 2;
      Q.tick(ctx, x0 + 22, 196, 40, span(t, t13 + .1, t13 + .5) * (1 - span(t, t14 - .3, t14 - .1)));
      caps(ctx, 'SAFE', x0 + 60, 210, env(t, t13 - .05, t14 - .1, .4, .3), { size: 40, col: P.cream, spacing: .22 });
      Q.tick(ctx, x0 + 60 + wS + 72, 196, 40, span(t, tWell + .1, tWell + .5) * (1 - span(t, t14 - .3, t14 - .1)));
      caps(ctx, 'WELL REGULATED', x0 + 60 + wS + 110, 210, env(t, tWell - .1, t14 - .1, .4, .3), { size: 40, col: P.cream, spacing: .22 });
      caps(ctx, 'HE SPLITS HIS SAVINGS ANYWAY', 960, 214, env(t, t14 - .05, t15 - .1, .4, .3), { size: 36, col: GOLD.lit, align: 'center', spacing: .2 });
      big(ctx, [['A new kind of danger', 0]], 960, 220, 90, span(t, t15 + .2, t15 + .8), { align: 'center' });
    } };

  // ================================================================ S16 NOT A ROBBERY, NOT A CRASH: A MACHINE'S ATTACK
  const S16 = { id: 'H.16', out: { k: 'pull', lead: .35, dur: 1.2, ease: sineIO, fadeFrom: .55, fadeTo: .95, radius: 14, win: [760, 120, 400, 225] },
    draw(ctx, t, s) {
      const t16 = s.r('H.16'), t17 = s.r('H.17'), t18 = s.r('H.18'), tHum = s.w('human', 0, t18 + 2.6);
      K.ground(ctx, t, { glow: [1300, 460, 900, .38], col: '#0f4a6a', stars: 60, seed: 16 });
      const go = sineIO(span(t, t18 - .3, t18 + .7));   // the cards move aside for the machine
      ctx.save(); ctx.translate(-250 * go, -40 * go); const sc = 1 - .35 * go; zoomAt(ctx, sc, 420, 300);
      const c1 = span(t, t16 - .3, t16 + .3), c2 = span(t, t17 - .3, t17 + .3);
      K.card(ctx, 180, 250, 420, 360, c1, { title: 'ROBBERY', draw: (c, x, y, w) => K.sack(c, x + w / 2, y + 150, 74) });
      Q.strike(ctx, 200, 590, 580, 270, span(t, t16 + .45, t16 + .85), { col: P.cream, lw: 10 });
      K.card(ctx, 660, 250, 420, 360, c2, { title: 'CRASH', draw: (c, x, y, w) => K.crashChart(c, x + 60, y + 60, w - 120, 180, span(t, t17 - .1, t17 + .6)) });
      Q.strike(ctx, 680, 590, 1060, 270, span(t, t17 + .5, t17 + .9), { col: P.cream, lw: 10 });
      ctx.restore();
      const mu = span(t, t18 - .2, t18 + .5); if (mu <= 0) return;
      K.machine(ctx, 1300, 470, 40 * expoOut(mu), t, { a: mu });
      attackWeb(ctx, 1300, 470, .82, t, span(t, t18 + .1, t18 + 3.2), mu);
      const pu = span(t, tHum - .6, tHum);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= pu; K.person(ctx, 600, 820, 170, { pose: 'look', dir: 1, look: .6, light: 1, back: .6 }); ctx.restore(); }
      K.T(ctx, '?', 650, 610, { size: 90, serif: true, col: P.cream, align: 'center', a: span(t, tHum - .3, tHum + .2) });
      caps(ctx, 'AN ATTACK DESIGNED BY A MACHINE', 1300, 130, span(t, t18 + .2, t18 + .8), { size: 34, col: CYAN.body, align: 'center', spacing: .2 });
      caps(ctx, 'IN A WAY NO HUMAN UNDERSTANDS', 1300, 810, span(t, tHum - .4, tHum + .2), { size: 28, col: P.cream, align: 'center', spacing: .2 });
    } };

  // ================================================================ S19 WHAT HIS PLAN PROTECTS
  const G2 = K.templeGeo(1160, 800, 400);
  const S19 = { id: 'H.19', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .6, rim: '#fff2c4', flare: true, c: (t) => [1160, G2.yE + 120, 40] },
    draw(ctx, t, s) {
      const t19 = s.r('H.19'), t20 = s.r('H.20'), t21 = s.r('H.21');
      const cam = { x: K.drift(t, 6, 3) + 20 * sineIO(span(t, s.a, s.b)), y: K.drift(t, 3, 4), z: 1.02 + .05 * sineIO(span(t, t21 - .3, s.b)), fx: 960, fy: 560 };
      const cr = span(t, t21 + .1, t21 + 1.6);
      K.street(ctx, t, { cam, banks: [{ x: 760, lit: .5, glow: .4 }, { x: 1160, lit: .55, glow: .6, crack: cr }, { x: 1560, lit: .5, glow: .4 }], you: { x: 300, y: 905, h: 150, pose: 'stand', look: .2 },
        after(c, geo) {
          // the web of the machine still hangs in the sky, fading
          attackWeb(c, 960, 232, .33, t, 1, 1 - span(t, s.a + .3, s.a + 1.1));
          // gold threads: your savings in three banks (his plan)
          const th = span(t, t19 - .1, t19 + .9);
          geo.forEach((g, i) => { if (!g || th <= 0) return; c.save(); c.setLineDash([8, 10]); c.lineDashOffset = -t * 30; c.strokeStyle = rgba(GOLD.lit, .55 * th); c.lineWidth = 2.5; c.beginPath(); c.moveTo(310, 770); c.quadraticCurveTo(lerp(310, g.cx, .5), 640 - i * 30, lerp(310, g.cx, th), lerp(770, g.yS - 20, th)); c.stroke(); c.restore(); });
          K.ring(c, 300, 830, 110, span(t, t20 - .1, t20 + .8), t);
        } });
      caps(ctx, 'HIS PLAN', 960, 200, env(t, t19 + .7, t20 - .1, .4, .3), { size: 40, col: GOLD.lit, align: 'center', spacing: .26 });
      K.label(ctx, 'PROTECTS A SAVER', 300, 640, span(t, t20 + .1, t20 + .7), { size: 30, col: GOLD.lit });
      Q.tick(ctx, 300, 590, 40, span(t, t20 + .4, t20 + .9));
      caps(ctx, 'THE BANK: NOT PROTECTED', 1160, 200, span(t, t21 + .2, t21 + .8), { size: 40, col: P.cream, align: 'center', spacing: .2 });
    } };
  return [S6, S11, S16, S19];
}
