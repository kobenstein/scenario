// Film 108 · c04 IT HEARS, part 2 (2.16–2.21): the guitar.
// S1 '2.16' A GUITAR OF GOLD LIGHT, the strings ring, gold rings leave the sound hole · 2.17 it stands aside: GEORGIOS KONSTANTOPOULOS,
//    his real post (@gakonst), 22 YEARS ON GUITAR · 2.18 Little Wing · JIMI HENDRIX · a clock spins: COUNTLESS HOURS · 2.19 the left side
//    rises away: the eye listens to the LIVE RECORDING (gold wave) · 2.20 a six-line tab fills with cyan notes behind a playhead:
//    NOTE BY NOTE (the post's "annotated by GPT 6.3 Astra" marked)       carrier: SLIDE →
// S2 '2.21' YOUR SONG: you with a guitar under a lamp, a phone films you   carrier: PORTAL into the phone screen → c05 (the eye opens)
import { Path2D, PathOp } from '@napi-rs/canvas';
import * as K from '../lib/f108_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, caps, big, T, GOLD, CYAN, AMBER, NIGHT, INK, prng } = K;
const { lab, env, drift, halo } = K;

// guitar(ctx, x, y, s, ang, t, o): an acoustic guitar of gold light; (x, y) = body centre, ang = rotation (0 = neck straight up).
// o { a, vib 0..1 (strings ring), rings 0..1 } → sound-hole position in caller space
export function guitar(ctx, x, y, s, ang, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return [x, y];
  const ca = Math.cos(ang), sa = Math.sin(ang), toC = (u, v) => [x + (u * ca - v * sa) * s, y + (u * sa + v * ca) * s];
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  halo(ctx, 0, -40, 420, .32, GOLD.base, GOLD.lit);
  // neck + headstock
  ctx.fillStyle = K.lin(ctx, -26, 0, 26, 0, [[0, GOLD.shade], [.5, mixHex(GOLD.base, GOLD.shade, .3)], [1, GOLD.deep]]); ctx.fillRect(-24, -560, 48, 420);
  ctx.fillStyle = mixHex(GOLD.shade, NIGHT.a, .3); ctx.beginPath(); ctx.roundRect(-38, -672, 76, 118, 14); ctx.fill();
  for (let i = 0; i < 3; i++) for (const sx of [-1, 1]) { ctx.fillStyle = rgba(GOLD.lit, .9); ctx.beginPath(); ctx.arc(sx * 50, -650 + i * 36, 9, 0, 7); ctx.fill(); }
  for (let i = 0; i < 13; i++) { const fy = -560 + 400 * (1 - Math.pow(.94, i * 1.6)) ; ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(-24, fy, 48, 2.5); }
  // body: two bouts, lit from the top left
  const b1 = new Path2D(), b2 = new Path2D(), b3 = new Path2D(); b1.ellipse(0, 70, 158, 150, 0, 0, Math.PI * 2); b2.ellipse(0, -95, 122, 112, 0, 0, Math.PI * 2); b3.rect(-112, -100, 224, 170); const bp = b1.op(b2, PathOp.Union).op(b3, PathOp.Union);
  ctx.fillStyle = K.rad(ctx, -50, -60, 300, [[0, GOLD.lit], [.45, GOLD.base], [1, GOLD.shade]]); ctx.fill(bp);
  ctx.strokeStyle = rgba(GOLD.core, .7); ctx.lineWidth = 4; ctx.stroke(bp);
  // sound hole with rosette, bridge
  ctx.fillStyle = NIGHT.a; ctx.beginPath(); ctx.arc(0, -30, 44, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.core, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -30, 54, 0, 7); ctx.stroke(); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, -30, 60, 0, 7); ctx.stroke();
  ctx.fillStyle = GOLD.deep; ctx.beginPath(); ctx.roundRect(-52, 112, 104, 18, 6); ctx.fill();
  // six strings: thin lines; when they ring a faint band shows the swing
  const vib = clamp(o.vib ?? 0);
  for (let i = 0; i < 6; i++) { const xb = -30 + i * 12, xn = -15 + i * 6, amp = vib * (2.5 + i * .7) * (.7 + .3 * Math.sin(t * 9 + i * 1.7));
    if (amp > .3) { ctx.fillStyle = rgba(GOLD.core, .22); ctx.beginPath(); ctx.moveTo(xn, -560); ctx.quadraticCurveTo((xn + xb) / 2 - amp * 2, -215, xb, 121); ctx.quadraticCurveTo((xn + xb) / 2 + amp * 2, -215, xn, -560); ctx.fill(); }
    ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 1.4 + i * .25; ctx.beginPath(); ctx.moveTo(xn, -560); ctx.lineTo(xb, 121); ctx.stroke(); }
  ctx.restore();
  const hole = toC(0, -30);
  if ((o.rings ?? 0) > 0) K.soundRings(ctx, hole[0], hole[1], t, { a: o.rings, n: 5, per: 2.2, r0: 60 * s, r1: 900 * s, flat: 1, w: 3 });
  return hole;
}

// a clock face whose hand spins (hours passing)
function clock(ctx, x, y, r, t, u) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y); ctx.scale(rise(u), rise(u));
  ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; ctx.fillStyle = rgba(GOLD.lit, .8); ctx.fillRect(Math.cos(an) * r * .8 - 2, Math.sin(an) * r * .8 - 2, 4, 4); }
  const h = t * 2.4, m = t * 14; ctx.lineCap = 'round';
  ctx.strokeStyle = rgba(P.cream, .95); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(h) * r * .5, -Math.cos(h) * r * .5); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(m) * r * .78, -Math.cos(m) * r * .78); ctx.stroke();
  ctx.restore();
}

// the tab: six lines, numbers appear behind a playhead
const TAB = (() => { const r = prng(108); return Array.from({ length: 34 }, (_, i) => ({ x: i / 33, s: Math.floor(r() * 6), f: [0, 2, 3, 5, 7, 8, 10, 12, 14, 15][Math.floor(r() * 10)] })); })();
function tab(ctx, x0, x1, y0, gap, t, u, head) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = rgba(P.cream, .35); ctx.fillRect(x0, y0 + i * gap, (x1 - x0) * sineIO(span(u, i * .05, .6 + i * .05)), 2); }
  caps(ctx, 'T', x0 - 40, y0 + gap * 1.6, 1, { size: 22, col: INK.sub }); caps(ctx, 'A', x0 - 40, y0 + gap * 2.8, 1, { size: 22, col: INK.sub }); caps(ctx, 'B', x0 - 40, y0 + gap * 4, 1, { size: 22, col: INK.sub });
  const hx = lerp(x0, x1, head);
  for (const n of TAB) { const nx = lerp(x0 + 30, x1 - 30, n.x); if (nx > hx) break; const k = clamp((hx - nx) / 40); const yy = y0 + n.s * gap;
    ctx.fillStyle = rgba(NIGHT.a, .95); ctx.beginPath(); ctx.roundRect(nx - 14, yy - 13, 28, 26, 6); ctx.fill();
    T(ctx, String(n.f), nx, yy + 8, { size: 22, weight: 700, col: CYAN.core, align: 'center', a: k }); }
  if (head > 0 && head < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, hx - 60, 0, hx, 0, [[0, rgba(CYAN.deep, 0)], [1, rgba(CYAN.body, .4)]]); ctx.fillRect(hx - 60, y0 - 20, 60, gap * 5 + 40); ctx.restore();
    ctx.fillStyle = rgba(CYAN.core, .9); ctx.fillRect(hx - 1.5, y0 - 24, 3, gap * 5 + 48); }
  ctx.restore();
}

export default async function c04(Tm, R) {
  // ================================================================ S1 THE GUITAR → GEORGIOS → THE TAB
  const CARD = { x: 1100, y: 196, w: 700 };
  const S1 = { id: '2.16', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tB = s.w('beautiful'), t17 = s.r('2.17'), tTw = s.w('twenty-two years'), t18 = s.r('2.18'), tH = s.w('Jimi Hendrix'), tC = s.w('countless hours'),
        t19 = s.r('2.19'), tLv = s.w('live recording'), t20 = s.r('2.20'), tLb = s.w('labeled'), tNb = s.w('note by note');
      K.stage(ctx, t, { glow: [lerp(960, 420, sineIO(span(t, t17 - .6, t17 + .8))), 520, 1000, .4], col: GOLD.shade, stars: 40 });
      // the guitar: centre stage, then it steps aside to the left; at 2.19 it leaves upward with the left column
      const g = sineIO(span(t, t17 - .7, t17 + .9)), up = sineIO(span(t, t19 - .6, t19 + .6));
      const gx = lerp(960, 250, g), gy = lerp(600, 640, g) - 760 * up, gs = lerp(.95, .56, g), ga = lerp(-.55, -.12, g) + .02 * Math.sin(t * .8);
      guitar(ctx, gx, gy, gs, ga, t, { vib: .3 + .7 * span(t, tB - .4, tB + .2) * (1 - .6 * g), rings: (.25 + .75 * span(t, tB - .4, tB + .3)) * (1 - .7 * g) * (1 - up), a: 1 - up });
      // the left column (rises away at 2.19)
      ctx.save(); ctx.translate(0, -760 * up); ctx.globalAlpha *= 1 - up;
      const X = 470, nu = span(t, t17 - .1, t17 + .7), d18 = 1 - .55 * span(t, t18 - .3, t18 + .3);
      big(ctx, 'Georgios Konstantopoulos', X, 280, 60, nu);
      caps(ctx, 'CTO, PARADIGM · ON X', X + 2, 326, span(t, t17 + .2, t17 + .9), { size: 20, col: INK.sub, spacing: .16 });
      ctx.save(); ctx.globalAlpha *= d18;
      K.counter(ctx, t, 22, X + 70, 520, 150, span(t, tTw - .5, tTw + .3), { warm: .95 });
      caps(ctx, 'YEARS', X + 170, 470, span(t, tTw - .2, tTw + .4), { size: 26, col: GOLD.lit, spacing: .2 });
      caps(ctx, 'ON GUITAR', X + 170, 506, span(t, tTw, tTw + .5), { size: 26, col: P.cream, spacing: .2 });
      ctx.restore();
      big(ctx, 'Little Wing', X, 660, 70, span(t, tH - .4, tH + .3));
      caps(ctx, 'JIMI HENDRIX · ROYAL ALBERT HALL 1969', X + 2, 706, span(t, tH, tH + .6), { size: 19, col: GOLD.lit, spacing: .16 });
      const cu = span(t, tC - .5, tC + .2); clock(ctx, 880, 520, 54, t + 3 * span(t, tC - .5, t19), cu);
      caps(ctx, 'COUNTLESS HOURS', 880, 612, span(t, tC - .2, tC + .4), { size: 20, col: P.cream, align: 'center' });
      ctx.restore();
      // his real post (stays through the shot)
      K.postCard(ctx, t, 'F04', { ...CARD, u: span(t, t17 - .3, t17 + .6), marks: [["I've practiced guitar for 22 years", tTw - .2, 1.0], ['annotated by GPT 6.3 Astra', tLb - .1, .9]], tilt: .01 });
      // 2.19 the eye listens to the live recording · 2.20 the tab fills, note by note
      const lu = span(t, t19 - .2, t19 + .6);
      if (lu > 0) {
        K.eye(ctx, 300, 330, 70, t, { a: lu, open: span(t, t19, t19 + .8), listen: span(t, tLv - .3, tLv + .4), look: [.8, .6] });
        K.wave(ctx, 420, 1000, 360, t, { u: span(t, tLv - .4, tLv + .6), amp: 130, n: 60, col: GOLD, seed: 5, speed: 1.4 });
        caps(ctx, 'A LIVE RECORDING', 420, 480, span(t, tLv, tLv + .5), { size: 22, col: GOLD.lit, spacing: .2 });
        caps(ctx, 'ROYAL ALBERT HALL, 1969 · NO SOUND FROM IT HERE', 420, 512, span(t, tLv + .3, tLv + .8), { size: 16, col: INK.sub, spacing: .16 });
      }
      const tu = span(t, t20 - .5, t20 + .2);
      tab(ctx, 200, 1780, 650, 30, t, tu, span(t, t20 + .1, s.b - .2));
      lab(ctx, 'NOTE BY NOTE', 1780, 612, span(t, tNb - .2, tNb + .4), { size: 24, col: CYAN.core, align: 'right' });
    } };

  // ================================================================ S2 YOUR SONG (you, a lamp, a phone films you)
  const PH = [1190, 150, 380, 660], SCR = [PH[0] + 16, PH[1] + 16, PH[2] - 32, PH[3] - 32];
  const S2 = { id: '2.21', out: { k: 'portal', lead: .5, dur: 1.2, win: SCR, ease: sineIO },
    draw(ctx, t, s) {
      const tV = s.w('one video away');
      const k = sineIO(span(t, s.a - .5, s.b + .5));
      ctx.save(); K.zoomAt(ctx, 1.0 + .04 * k, 900, 560);
      K.stage(ctx, t, { glow: [560, 470, 900, .42], col: AMBER.shade, stars: 18 });
      // the room: floor, a lamp, you with the guitar
      ctx.fillStyle = K.lin(ctx, 0, 790, 0, H, [[0, mixHex(NIGHT.b, AMBER.shade, .12)], [1, P.night0]]); ctx.fillRect(-W, 790, W * 3, H);
      ctx.fillStyle = rgba(P.night0, .9); ctx.fillRect(268, 330, 8, 462); ctx.beginPath(); ctx.ellipse(272, 792, 60, 10, 0, 0, 7); ctx.fill();
      halo(ctx, 272, 330, 330, .55 + .04 * Math.sin(t * 1.7), AMBER.base, AMBER.core);
      ctx.fillStyle = K.lin(ctx, 0, 250, 0, 340, [[0, AMBER.shade], [1, AMBER.lit]]); ctx.beginPath(); ctx.moveTo(222, 340); ctx.lineTo(322, 340); ctx.lineTo(296, 252); ctx.lineTo(248, 252); ctx.closePath(); ctx.fill();
      K.you(ctx, 600, 792, 400, { look: .35 + .05 * Math.sin(t * .6), armR: [.9, -.6 + .08 * Math.sin(t * 7)], armL: [-.5, .9] });
      guitar(ctx, 612, 610, .3, 1.15 + .02 * Math.sin(t * .9), t, { vib: .8, rings: .5 });
      ctx.restore();
      // the phone in front (screen to us): it films you
      const [px, py, pw, ph] = PH, pu = span(t, s.a - .2, s.a + .7), e = expoOut(pu);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= clamp(pu * 2); ctx.translate(0, (1 - e) * 120);
        halo(ctx, px + pw / 2, py + ph / 2, 520, .3, CYAN.deep, CYAN.body);
        ctx.fillStyle = '#0b0d1c'; ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 46); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.stroke();
        const [sx, sy, sw, sh] = SCR; ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 34); ctx.clip();
        ctx.fillStyle = K.lin(ctx, 0, sy, 0, sy + sh, [[0, mixHex(NIGHT.c, CYAN.deep, .35)], [1, NIGHT.a]]); ctx.fillRect(sx, sy, sw, sh);
        halo(ctx, sx + sw * .3, sy + sh * .35, 260, .4, AMBER.shade, AMBER.base);
        K.you(ctx, sx + sw / 2, sy + sh * .86, sh * .62, { look: .35, armR: [.9, -.6 + .08 * Math.sin(t * 7)], armL: [-.5, .9] });
        guitar(ctx, sx + sw / 2 + 8, sy + sh * .86 - sh * .62 * .45, .3 * sh * .62 / 400, 1.15, t, { vib: .8 });
        ctx.restore();
        K.viewfinder(ctx, sx + 26, sy + 60, sw - 52, sh - 140, t, 1, { label: '' });
        const ru = span(t, tV - .3, tV + .3); if (ru > 0) { ctx.fillStyle = rgba(P.cream, .9); ctx.beginPath(); ctx.arc(px + pw / 2, py + ph - 62, 26, 0, 7); ctx.fill(); ctx.fillStyle = rgba(AMBER.base, .9 * ru); ctx.beginPath(); ctx.arc(px + pw / 2, py + ph - 62, 18 - 6 * ru, 0, 7); ctx.fill(); }
        ctx.restore(); }
    } };

  return [S1, S2];
}
