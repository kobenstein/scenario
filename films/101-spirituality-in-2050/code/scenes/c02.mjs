// Film 101 · c02 TODAY (LEAD) · rows 2.01-2.09 + clip C1 · 1:02.1-1:45.9 · docs/shots.md
// S1 '2.01' ONE TAKE: inside the golden bubble (c01's portal lands here) → it recedes into today's night sky while the warm morning drains to
//    night blue → 2.02 the same "?" lands small on a phone at night → 2.03 the screen grows into a chat window (no logo), beside it a maker at
//    a microphone on a small stage: TO MACHINES · AND TO THEIR MAKERS → 2.04 the chat window becomes a video player (no logo): an A.I. voice
//    reads from two open books, BIBLE · BUDDHIST SUTRAS: WHAT COMES AFTER DEATH? → 2.05 the player steps aside: the view counter rolls to
//    900,215 in 5 days, the channel's ~10,000 subscribers as a tiny bar under a huge one → 2.06 the camera tilts down to the name card ELON
//    MUSK, the interviewer's question MEANING AND PURPOSE? over a dark frame → the clip opens out of that frame (openFn)
// C1 the interview clip, full frame (clips101.mjs)                               carrier: PULL back into the centre of S3
// S3 '2.07' CAREFUL. (a gold rule) → 2.08 a small disc on a stall, a lamp throws its shadow HUGE on the wall: A.I. TO SELL · EVERY REASON TO
//    MAKE IT SOUND ENORMOUS → 2.09 the shadow shrinks back; his answer as type "I guess we'll find out." and a dashed slot, I KNOW struck
//    through thinly: NOT CLAIMED: TO KNOW → PORTAL into the dashed slot (c03 / 3.01 starts with the single golden "?" in its middle)
import * as K from '../lib/f101_kit.mjs';
import { kf, fadeOut, openBook, CREAM, PAPERB, INKB, STEELC, STEELD } from '../lib/f101_lead.mjs';
import { clipShot, openFn } from './clips101.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, drift, prng, halo, caps, capsW, big, T, measure, lin, rad, stars,
  machine, person, bubble, phone, source, rise, uiBar, town, GOLD, CYAN, STEEL, INK, PAPER, QG } = K;

const lerpR = (A, B, e) => A.map((v, i) => lerp(v, B[i], e));
const CHAT = [250, 170, 740, 520];      // the chat window (2.03)
const SCR0 = [783.3, 197.6, 353.5, 724.7];   // the phone's screen at rest (x 960, y 560, h 760): the chat window grows out of it
const PLAYER = [400, 104, 1120, 630];   // the video player (2.04, 16:9)
const PSMALL = [110, 126, 720, 405];    // the player steps aside (2.05)
const CARD = [1040, 300, 730];          // the Musk card's dark frame (16:9 → h 410.6): the clip opens out of it
const SRC_KOREA = 'YOUTUBE, SOUTH KOREA · 900,215 VIEWS IN 5 DAYS (DEC. 7–12, 2026) · SMALL CHANNEL, ABOUT 10,000 SUBSCRIBERS';

// the night of today (the warm Sunday morning drains out of it): night 0 = warm, 1 = night
function todaySky(ctx, t, night) {
  const top = mixHex('#2d4a95', '#060b24', night), mid = mixHex('#8c8fb8', '#0e1849', night), bot = mixHex('#f3c77a', '#1b2a68', night);
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, top], [.6, mid], [1, bot]]); ctx.fillRect(-W, -H, W * 3, H * 4);
  if (night > .25) stars(ctx, 31, 200, t, [0, -300, W, 1300], .75 * span(night, .25, 1));
}
// a chat panel at rect R (shared look with K.chatWindow, but drawn at any rect so the phone screen can grow into it); o.content(ctx, x, y, w, h, hh)
function chatPanel(ctx, t, [x, y, w, h], o = {}) {
  const r = Math.min(24, w * .07), a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 10, y + 16, w, h, r); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#1d2a66'], [1, '#121b4a']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
  ctx.strokeStyle = rgba('#7f93d6', .45); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip();
  const hh = clamp(h * .11, 30, 70), ch = o.chrome ?? 1;
  if (ch > 0) { ctx.save(); ctx.globalAlpha *= ch;
    ctx.fillStyle = rgba('#0b1236', .6); ctx.fillRect(x, y, w, hh); machine(ctx, x + hh * .62, y + hh / 2, hh * .19, t, { think: .3 });
    uiBar(ctx, x + hh * 1.05, y + hh * .41, Math.min(130, w * .24), hh * .17, rgba('#a9b2d8', .5));
    ctx.fillStyle = rgba('#0b1236', .7); ctx.beginPath(); ctx.roundRect(x + w * .04, y + h - hh * 1.22, w * .92, hh * .84, hh * .42); ctx.fill();
    ctx.restore(); }
  if (o.content) o.content(ctx, x, y, w, h, hh);
  ctx.restore(); ctx.restore();
}
// a message bubble inside a panel: who 'you' (gold, right) / 'ai' (cyan, left); dots = the typing dots instead of text
function msg(ctx, t, px, pw, y, k, o) {
  const size = 42 * k, u = clamp(o.u ?? 1); if (u <= 0) return; const me = o.who === 'you';
  const tw = o.dots ? 92 * k : measure(o.text, size, false, 500) + 46 * k, bh = size * 1.75, bx = me ? px + pw - 34 * k - tw : px + 34 * k;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5); ctx.translate(0, (1 - expoOut(u)) * 22 * k);
  if (me) halo(ctx, bx + tw / 2, y + bh / 2, tw * .8, .25, QG.glow, QG.hot);
  ctx.fillStyle = me ? rgba(GOLD.lit, .95) : rgba(CYAN.deep, .92); ctx.beginPath(); ctx.roundRect(bx, y, tw, bh, 20 * k); ctx.fill();
  if (o.dots) for (let i = 0; i < 3; i++) { const ph = Math.sin(t * 6 - i * .9); ctx.fillStyle = rgba(CYAN.core, .55 + .4 * ph); ctx.beginPath(); ctx.arc(bx + 26 * k + i * 20 * k, y + bh / 2 - 3 * k * ph, 6 * k, 0, 7); ctx.fill(); }
  else T(ctx, o.text, bx + 23 * k, y + bh * .64, { size, weight: 500, col: me ? '#2a1c08' : P.cream });
  ctx.restore();
}
// the video player's picture (no logo, no face): two open books, a small cyan disc reads from both (two thin beams), its voice as a wave
function playerPicture(ctx, t, x, y, w, h, o) {
  const k = w / 1120, a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#18225a'], [1, '#0b1340']]); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = rad(ctx, x + w / 2, y + h * .5, w * .5, [[0, rgba(CYAN.deep, .35)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(x, y, w, h);
  const by = y + h * .55, bl = [x + w * .24, by], br = [x + w * .76, by], dc = [x + w / 2, y + h * .4];
  // the beams from the disc to each book (it reads both)
  const rd = o.read ?? 1;
  for (const [bx, bb] of [[bl[0], o.bible ?? 1], [br[0], o.sutra ?? 1]]) { if (bb <= 0) continue; const g = lin(ctx, dc[0], dc[1], bx, by, [[0, rgba(CYAN.body, .55 * rd * bb)], [1, rgba(CYAN.body, .08 * bb)]]);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(dc[0], dc[1] - 6 * k); ctx.lineTo(bx, by - 60 * k); ctx.lineTo(bx, by + 40 * k); ctx.lineTo(dc[0], dc[1] + 6 * k); ctx.closePath(); ctx.fill(); }
  openBook(ctx, bl[0], bl[1], 250 * k, 170 * k, t, { a: clamp((o.bible ?? 1) * 2), rot: -.04 });
  openBook(ctx, br[0], br[1], 250 * k, 170 * k, t, { a: clamp((o.sutra ?? 1) * 2), rot: .04 });
  caps(ctx, 'BIBLE', bl[0], by + 140 * k, o.bible ?? 1, { size: 24 * k, col: P.cream, align: 'center', spacing: .2 });
  caps(ctx, 'BUDDHIST SUTRAS', br[0], by + 140 * k, o.sutra ?? 1, { size: 24 * k, col: P.cream, align: 'center', spacing: .2 });
  machine(ctx, dc[0], dc[1], 30 * k, t, { think: .8 });
  // the voice: a wave of bars under the disc
  const n = 23; for (let i = 0; i < n; i++) { const xx = dc[0] + (i - (n - 1) / 2) * 13 * k, env = Math.exp(-(((i - (n - 1) / 2) / 7) ** 2)), v = (.35 + .65 * Math.abs(Math.sin(t * 7.3 + i * 1.7) * Math.sin(t * 3.1 + i * .6))) * env * rd;
    ctx.fillStyle = rgba(CYAN.core, .85); ctx.beginPath(); ctx.roundRect(xx - 3 * k, by + 10 * k - 70 * k * v, 6 * k, 140 * k * v + 2, 3 * k); ctx.fill(); }
  // the title over the picture (a video title, top left)
  if ((o.title ?? 0) > 0) big(ctx, [['What comes after ', 0], ['death?', .8]], x + 44 * k, y + 92 * k, 56 * k, o.title);
  // the controls: a play glyph and the progress line
  const py = y + h - 34 * k; ctx.fillStyle = rgba(P.cream, .8); ctx.beginPath(); ctx.moveTo(x + 34 * k, py - 11 * k); ctx.lineTo(x + 54 * k, py); ctx.lineTo(x + 34 * k, py + 11 * k); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(P.cream, .25); ctx.fillRect(x + 76 * k, py - 2 * k, w - 110 * k, 4 * k);
  const pp = .08 + .5 * (o.play ?? 0); ctx.fillStyle = rgba(P.cream, .9); ctx.fillRect(x + 76 * k, py - 2 * k, (w - 110 * k) * pp, 4 * k); ctx.beginPath(); ctx.arc(x + 76 * k + (w - 110 * k) * pp, py, 8 * k, 0, 7); ctx.fill();
  ctx.restore();
}
// the counter: digits at a fixed advance (no jitter while they roll)
function counter(ctx, v, x, y, size, u) {
  if (u <= 0) return; const s = Math.round(v).toLocaleString('en-US'), adv = measure('0', size, true), cw = measure(',', size, true);
  let xx = x; for (const ch of s) { const cwid = ch === ',' ? cw + 4 : adv; big(ctx, [[ch, .75]], xx + (cwid - measure(ch, size, true)) / 2, y, size, u); xx += cwid; }
}

// a hanging tag (a card on a string): the stall's A.I. TO SELL
function hangTag(ctx, t, x, y, text, u) {
  if (u <= 0) return; const e = expoOut(u), w = capsW(text, 20, .14) + 40, h = 50, ang = .14 * (1 - e) * Math.sin(u * 14) + .025 * Math.sin(t * 1.3);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x, y); ctx.rotate(ang);
  ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 34); ctx.stroke();
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 6, 40, w, h, 8); ctx.fill();
  ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(-w / 2, 34, w, h, 8); ctx.fill();
  T(ctx, text, 0, 66, { size: 20, weight: 700, col: PAPER.ink, align: 'center', spacing: .14 }); ctx.restore();
}

export default async function c02(Tm, R) {
  // ================================================================ S1 one take: the bubble recedes → the phone → chat + maker → player → counter → name card
  const S1 = { id: '2.01', out: { k: 'fn', lead: .55, dur: .8, fn: openFn(CARD) },
    draw(ctx, t, s) {
      const a = s.a, t2 = s.r('2.02'), t3 = s.r('2.03'), tMa = s.w('machines'), tMk = s.w('makers'), t4 = s.r('2.04'), tCh = s.w('small channel'), tBi = s.w('Bible'),
        tBu = s.w('Buddhist'), tAD = s.w('after death'), t5 = s.r('2.05'), tNi = s.w('nine hundred'), tVi = s.w('views'), tWk = s.w('a week'), t6 = s.r('2.06'), tIn = s.w('interviewer'),
        tEM = s.w('Elon Musk');
      const night = sineIO(span(t, a - .25, a + 1.7)), ty = sineIO(span(t, t6 - .15, t6 + 1.05));   // ty: the tilt down to the name card (2.06)
      ctx.save(); ctx.translate(0, -260 * ty); todaySky(ctx, t, night);
      // today's town, low, its windows coming on as the night falls; it sinks away when the phone comes
      const tw = 1 - sineIO(span(t, t2 - .3, t2 + 1.0));
      if (tw > 0) { ctx.save(); ctx.translate(0, 120 * (1 - tw)); town(ctx, t, { y: 930, seed: 23, lit: .2 + .6 * night, dawn: .7 * (1 - night), scale: .95, a: tw }); ctx.restore(); }
      ctx.restore();
      ctx.save(); ctx.translate(0, -1100 * ty);
      // ---- 2.01 the bubble recedes (r 560 → a far glow), 2.02 the glow drops onto the phone's screen
      const e1 = sineIO(span(t, a - .15, a + 2.0)), rise2 = expoOut(span(t, t2 - .45, t2 + .7)), m3 = sineIO(span(t, t3 - .15, t3 + .85));
      const py = lerp(1560, 560, rise2) + 980 * sineIO(span(m3, .15, 1)), phA = 1 - span(m3, .15, .5);
      let scrR = [960 - 176.7, py - 362.4, 353.5, 724.7];
      if (rise2 > 0 && phA > 0) { ctx.save(); ctx.globalAlpha *= phA; const r = phone(ctx, t, { x: 960, y: py, h: 760, rot: 0, glow: .7 }, (c, w, h) => {
        c.fillStyle = lin(c, 0, 0, 0, h, [[0, '#121b4a'], [1, '#0b1236']]); c.fillRect(0, 0, w, h);
        c.fillStyle = rgba('#0b1236', .8); c.fillRect(0, 0, w, 88); machine(c, 40, 52, 11, t, { think: .2 }); uiBar(c, 64, 46, 90, 11, rgba('#a9b2d8', .5));
        c.fillStyle = rgba('#0b1236', .9); c.beginPath(); c.roundRect(18, h - 78, w - 36, 52, 26); c.fill(); }); if (r) scrR = [r.x, r.y, r.w, r.h]; ctx.restore(); }
      // the bubble: big gold (the c01 portal looks into it) → far → onto the phone screen (it becomes the "you" message of the chat)
      const drop = sineIO(span(t, t2 - .3, t2 + .55)), rB = 560 * Math.pow(16 / 560, e1), yB = lerp(540, 300, e1);
      const onScreen = [scrR[0] + scrR[2] * .66, scrR[1] + scrR[3] * .26];
      const bx = lerp(960, onScreen[0], drop), byy = lerp(yB, onScreen[1], drop), br = lerp(rB, 44, drop);
      const bA = 1 - span(m3, 0, .35);
      if (bA > 0) { ctx.save(); ctx.globalAlpha *= bA; if (br < 60 && drop < .5) halo(ctx, bx, byy, 90, .55 * (1 - drop * 2), QG.glow, QG.core);
        bubble(ctx, bx, byy, br, t, { u: 1, col: 'gold', text: '?', glow: 1, streak: e1 < .2, tail: 2.3, breathe: 1 - drop }); ctx.restore(); }
      // ---- 2.03 the screen grows into the chat window; the question becomes the first message; the A.I. starts typing
      const m4 = sineIO(span(t, t4 - .35, t4 + .75)), m5 = sineIO(span(t, t5 - .25, t5 + .9));
      const PR = m4 < 1 ? lerpR(lerpR(SCR0, CHAT, m3), PLAYER, m4) : lerpR(PLAYER, PSMALL, m5);
      const panA = span(m3, 0, .22);
      chatPanel(ctx, t, PR, { a: panA, chrome: 1 - span(m4, 0, .4), content: (c, x, y, w, h, hh) => {
        const kk = w / CHAT[2], ca = 1 - span(m4, 0, .45);
        if (ca > 0) { c.save(); c.globalAlpha *= ca;
          msg(c, t, x, w, y + hh + 40 * kk, kk, { who: 'you', text: 'Why are we here?', u: span(m3, .35, .9) });
          msg(c, t, x, w, y + hh + 170 * kk, kk, { who: 'ai', dots: true, u: span(t, tMa - .15, tMa + .35) });
          c.restore(); }
        const pa = span(m4, .35, 1); if (pa > 0) playerPicture(c, t, x, y, w, h, { a: pa, bible: span(t, tBi - .15, tBi + .4), sutra: span(t, tBu - .15, tBu + .4), title: span(t, tAD - .25, tAD + .45), play: span(t, t4, t6), read: 1 - .5 * m5 });
      } });
      // the labels of 2.03 and the maker's stage
      const lab = 1 - span(m4, 0, .35);
      caps(ctx, 'TO MACHINES', CHAT[0] + CHAT[2] / 2, 812, span(t, tMa - .1, tMa + .4) * lab, { size: 26, col: CYAN.body, align: 'center', spacing: .22 });
      const stU = span(t, tMa + .05, tMa + 1.0), stX = 600 * m4;
      if (stU > 0 && m4 < 1) { ctx.save(); ctx.globalAlpha *= clamp(stU * 2) * (1 - m4); ctx.translate(stX, (1 - expoOut(stU)) * 70);
        const sx = 1480;
        // the backdrop screen with the maker's disc
        ctx.fillStyle = rgba('#0b1236', .9); ctx.beginPath(); ctx.roundRect(sx - 250, 180, 500, 282, 12); ctx.fill(); ctx.strokeStyle = rgba('#7f93d6', .4); ctx.lineWidth = 1.5; ctx.stroke();
        machine(ctx, sx, 321, 40, t, { think: .3 });
        // the floor, the spotlight
        ctx.fillStyle = rgba('#0a1238', .95); ctx.beginPath(); ctx.ellipse(sx, 712, 270, 34, 0, 0, 7); ctx.fill();
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 40, 0, 712, [[0, rgba('#cfe0f4', .0)], [.3, rgba('#cfe0f4', .1)], [1, rgba('#cfe0f4', .2)]]);
        ctx.beginPath(); ctx.moveTo(sx - 30, 40); ctx.lineTo(sx + 30, 40); ctx.lineTo(sx + 200, 712); ctx.lineTo(sx - 200, 712); ctx.closePath(); ctx.fill(); ctx.restore();
        // the maker (an indigo silhouette, steel rim), the lectern, the microphone
        person(ctx, sx + 6, 706, 330, { dir: -1, look: .08, light: -1, back: .35, armR: [.35, 1.1], armL: [-.35, .35] });
        ctx.fillStyle = mixHex('#2a2347', '#55719f', .25); ctx.beginPath(); ctx.moveTo(sx - 86, 560); ctx.lineTo(sx + 86, 560); ctx.lineTo(sx + 66, 712); ctx.lineTo(sx - 66, 712); ctx.closePath(); ctx.fill();
        ctx.fillStyle = rgba(STEEL.lit, .55); ctx.fillRect(sx - 86, 560, 172, 6);
        ctx.strokeStyle = STEEL.shade; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(sx - 20, 560); ctx.quadraticCurveTo(sx - 40, 520, sx - 52, 500); ctx.stroke(); ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.ellipse(sx - 56, 494, 9, 14, -.5, 0, 7); ctx.fill();
        ctx.restore();
        // the question also goes to them: a small gold "?" floats up from the hall toward the microphone
        const qk = span(t, tMk - .6, tMk + .6); if (qk > 0 && m4 < 1) bubble(ctx, lerp(1200, 1390, sineIO(qk)) + stX, lerp(760, 520, sineIO(qk)), 34, t, { u: clamp(qk * 3), col: 'gold', text: '?', a: 1 - m4, tail: 2.3 });
        caps(ctx, 'AND TO THEIR MAKERS', 1480 + stX, 812, span(t, tMk - .1, tMk + .4) * lab, { size: 26, col: STEEL.lit, align: 'center', spacing: .22 });
      }
      // ---- 2.04 under the player: the channel line
      const plB = PR[1] + PR[3];
      caps(ctx, 'SMALL CHANNEL · SOUTH KOREA', PR[0] + 52, plB + 50, span(t, tCh - .1, tCh + .4) * span(m4, .8, 1), { size: 22, col: P.cream, spacing: .18 });
      if (span(t, tCh - .1, tCh + .4) * span(m4, .8, 1) > 0) { ctx.save(); ctx.globalAlpha *= span(t, tCh - .1, tCh + .4); ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.arc(PR[0] + 22, plB + 42, 15, 0, 7); ctx.fill(); ctx.restore(); }
      // ---- 2.05 the counter and the two bars
      const cu = span(t, tNi - .35, tNi + .25);
      if (cu > 0) {
        counter(ctx, 900215 * quartIO(span(t, tNi - .25, tVi + .35)), 940, 330, 150, cu);
        caps(ctx, 'VIEWS · IN 5 DAYS', 946, 398, span(t, tVi - .1, tVi + .4), { size: 28, col: P.cream, spacing: .2 });
        const X0 = 430, L = 1300, b1 = span(t, tVi - .05, tVi + 1.0), b2 = span(t, tVi + .35, tVi + 1.0);
        caps(ctx, 'VIEWS', X0 - 26, 646, clamp(b1 * 3), { size: 22, col: P.cream, align: 'right' });
        if (b1 > 0) { ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(X0, 622, Math.max(2, L * expoOut(b1)), 30, [0, 5, 5, 0]); ctx.fill(); }
        caps(ctx, 'SUBSCRIBERS', X0 - 26, 726, clamp(b2 * 3), { size: 22, col: P.cream, align: 'right' });
        if (b2 > 0) { ctx.fillStyle = STEEL.base; ctx.beginPath(); ctx.roundRect(X0, 702, Math.max(2, L * 10000 / 900215 * expoOut(b2)), 30, [0, 4, 4, 0]); ctx.fill();
          T(ctx, 'about 10,000', X0 + 40, 728, { size: 40, serif: true, col: P.cream, a: span(b2, .3, 1) }); }
        if (b1 > 0) { ctx.fillStyle = rgba(INK.sub, .5); ctx.fillRect(X0 - 1, 606, 2, 142); }
      }
      source(ctx, SRC_KOREA, span(t, t4 + .3, t4 + 1.0) * fadeOut(t, s.r('2.06') - .4, .4));
      ctx.restore();
      // ---- 2.06 the name card (the tilt brings it up from below)
      if (ty > 0) { ctx.save(); ctx.translate(0, 1100 * (1 - ty));
        const [fx, fy, fw] = CARD, fh = fw * 9 / 16;
        ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(fx + 12, fy + 18, fw, fh, 12); ctx.fill();
        ctx.fillStyle = lin(ctx, fx, fy, fx + fw, fy + fh, [[0, '#18225a'], [1, '#0a1034']]); ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 12); ctx.fill();
        ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = rgba(P.cream, .3); ctx.beginPath(); ctx.moveTo(fx + fw / 2 - 22, fy + fh / 2 - 30); ctx.lineTo(fx + fw / 2 + 32, fy + fh / 2); ctx.lineTo(fx + fw / 2 - 22, fy + fh / 2 + 30); ctx.closePath(); ctx.fill();
        caps(ctx, 'INTERVIEW · DEC. 2026', fx + fw, fy - 26, span(t, t6, t6 + .6), { size: 22, col: GOLD.lit, spacing: .2, align: 'right' });
        const qu = span(t, tIn - .1, tIn + .5); if (qu > 0) bubble(ctx, fx + 40, fy + 40, 118, t, { u: qu, col: 'gold', lines: ['Meaning and', 'purpose?'], size: 42, tail: 2.3 });
        const nu = span(t, tEM - .35, tEM + .45), nx = 170, ny = 520;
        if (nu > 0) { ctx.fillStyle = rgba(GOLD.lit, rise(nu)); ctx.fillRect(nx - 26, ny - 86, 5, 168 * rise(nu));
          big(ctx, 'Elon Musk', nx, ny, 100, nu);
          caps(ctx, 'FOUNDER OF XAI', nx + 2, ny + 58, span(nu, .2, 1), { size: 24, col: P.cream, spacing: .18 });
          caps(ctx, 'TABLET MAGAZINE INTERVIEW · DEC. 2026', nx + 2, ny + 96, span(nu, .35, 1), { size: 22, spacing: .16 }); }
        ctx.restore(); }
    } };

  // ================================================================ C1 the interview clip (real footage), pulls back into the centre of S3
  const C1 = clipShot(Tm, R, 'C1', '2.07', { into: [720, 290, 480] });

  // ================================================================ S3 careful: the stall and its shadow → "I guess we'll find out." → the dashed slot
  const SLOT = [640, 520, 640, 150];
  const S3 = { id: '2.07', out: { k: 'portal', lead: .5, dur: 1.1, ease: sineIO, win: SLOT, radius: 14 },
    draw(ctx, t, s) {
      const a = s.a, t8 = s.r('2.08'), tSe = s.w('sell'), tRe = s.w('every reason'), tEn = s.w('enormous'), t9 = s.r('2.09'), tNo = s.w('notice'), tCl = s.w('claim'), tKn = s.w('to know');
      K.ground(ctx, t, { glow: [960, 440, 1000, .32], stars: 40, seed: 9 });
      const st = span(t, t8 - .35, t8 + .55), out9 = sineIO(span(t, t9 - .3, t9 + .3));
      // the wall and the floor of the market (a plain plane: the shadow falls on it)
      const wa = clamp(st * 1.5) * (1 - out9);
      if (wa > 0) { ctx.save(); ctx.globalAlpha *= wa; ctx.fillStyle = lin(ctx, 0, 0, 0, 700, [[0, '#101a4c'], [1, '#1c2a66']]); ctx.fillRect(-W, -H, W * 3, H + 700);
        ctx.fillStyle = '#0c143e'; ctx.fillRect(-W, 700, W * 3, 400); ctx.fillStyle = rgba(STEEL.lit, .15); ctx.fillRect(-W, 700, W * 3, 2); ctx.restore(); }
      // the shadow: grows HUGE on "enormous", shrinks back on 2.09
      const grow = expoOut(span(t, tRe - .1, tEn + .35)) * (1 - sineIO(span(t, t9 - .1, t9 + .8)));
      const shR = lerp(30, 330, grow), shY = lerp(560, 330, grow);
      if (st > 0 && out9 < 1) { ctx.save(); ctx.globalAlpha *= clamp(st * 2) * (1 - out9);
        // the lamp's light up the wall
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 960, 700, 700, [[0, rgba('#ffd88a', .16)], [1, rgba('#ffd88a', 0)]]); ctx.fillRect(260, 0, 1400, 700); ctx.restore();
        ctx.fillStyle = rad(ctx, 960, shY, shR * 1.08, [[0, rgba('#050920', .7)], [.86, rgba('#050920', .62)], [1, rgba('#050920', 0)]]); ctx.beginPath(); ctx.arc(960, shY, shR * 1.08, 0, 7); ctx.fill();
        for (let i = 1; i <= 3; i++) { ctx.strokeStyle = rgba(CYAN.body, .1 * grow); ctx.lineWidth = 2 + 3 * grow; ctx.beginPath(); ctx.arc(960, shY, shR * (1.1 + i * .16 + .03 * Math.sin(t * 1.4 + i)), 0, 7); ctx.stroke(); }
        ctx.restore(); }
      // the stall
      if (st > 0 && out9 < 1) { ctx.save(); ctx.globalAlpha *= clamp(st * 2) * (1 - out9); ctx.translate(0, (1 - expoOut(st)) * 60 + 240 * out9);
        ctx.fillStyle = STEEL.shade; ctx.fillRect(786, 452, 7, 160); ctx.fillRect(1127, 452, 7, 160);
        // the awning: steel stripes, scalloped hem
        for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#cfe0f4' : '#55719f'; ctx.beginPath(); ctx.moveTo(770 + i * 47.5, 410); ctx.lineTo(770 + (i + 1) * 47.5, 410); ctx.lineTo(770 + (i + 1) * 47.5, 466); ctx.arc(770 + (i + .5) * 47.5, 466, 23.75, 0, Math.PI); ctx.closePath(); ctx.fill(); }
        ctx.fillStyle = '#2b3a78'; ctx.fillRect(760, 402, 400, 10);
        // the counter
        ctx.fillStyle = '#2a2347'; ctx.fillRect(774, 610, 372, 112); ctx.fillStyle = '#3a3264'; ctx.fillRect(764, 600, 392, 14); ctx.fillStyle = rgba(GOLD.lit, .15); ctx.fillRect(774, 640, 372, 3);
        // the small disc on its stand (its real size)
        ctx.fillStyle = STEEL.shade; ctx.fillRect(954, 572, 12, 28); ctx.fillRect(936, 596, 48, 6);
        machine(ctx, 960, 548, 26, t, { think: .2 });
        // the megaphone at the counter's right, aimed at the hall, sound arcs
        ctx.save(); ctx.translate(1160, 560); ctx.rotate(-.18);
        ctx.fillStyle = STEEL.base; ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(120, -46); ctx.lineTo(120, 46); ctx.lineTo(0, 12); ctx.closePath(); ctx.fill();
        ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.ellipse(120, 0, 10, 46, 0, 0, 7); ctx.fill(); ctx.fillStyle = STEEL.shade; ctx.fillRect(-26, -12, 28, 24); ctx.fillRect(20, 10, 12, 34);
        for (let i = 0; i < 3; i++) { const ph = (t * .9 + i / 3) % 1; ctx.strokeStyle = rgba(P.cream, .5 * Math.sin(Math.PI * ph) * grow); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(130, 0, 30 + 120 * ph, -.6, .6); ctx.stroke(); }
        ctx.restore();
        // the lamp on the floor in front
        ctx.fillStyle = '#0a1030'; ctx.beginPath(); ctx.moveTo(930, 790); ctx.lineTo(990, 790); ctx.lineTo(978, 760); ctx.lineTo(942, 760); ctx.closePath(); ctx.fill(); halo(ctx, 960, 760, 60, .5, '#ffd88a', '#fff1c8');
        hangTag(ctx, t, 1040, 470, 'A.I. TO SELL', span(t, tSe - .3, tSe + .5));
        ctx.restore(); }
      caps(ctx, 'EVERY REASON TO MAKE IT SOUND ENORMOUS', 960, 836, span(t, tRe - .1, tRe + .5) * (1 - out9), { size: 24, col: P.cream, align: 'center', spacing: .2 });
      // CAREFUL.: big on 2.07, then a heading over the stall, gone on 2.09
      const cu = span(t, a - .2, a + .45), mv = sineIO(span(t, t8 - .25, t8 + .6)), cA = 1 - span(t, t9 - .3, t9 + .2);
      if (cu > 0 && cA > 0) { ctx.save(); ctx.globalAlpha *= cA; const cy = lerp(500, 196, mv), cs = lerp(150, 64, mv);
        big(ctx, [['Careful.', .55]], 960, cy, cs, cu, { align: 'center' });
        const rl = expoOut(span(t, a - .05, a + .7)) * lerp(260, 120, mv); ctx.fillStyle = GOLD.lit; ctx.fillRect(960 - rl, cy + cs * .32, rl * 2, 4); ctx.restore(); }
      // 2.09 his answer as type, the dashed slot where "to know" would be
      const qa = span(t, tNo - .2, tNo + .5);
      if (qa > 0) {
        big(ctx, '“I guess we\'ll find out.”', 960, 380, 86, qa, { align: 'center' });
        caps(ctx, 'ELON MUSK · DEC. 2026', 960, 444, span(qa, .3, 1), { size: 22, align: 'center', spacing: .2 });
        const su = span(t, tNo + .45, tNo + 1.0); if (su > 0) { const [x, y, w, h] = SLOT; ctx.save(); ctx.globalAlpha *= clamp(su * 2); ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.lineDashOffset = -t * 14;
          ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.stroke(); ctx.setLineDash([]);
          T(ctx, 'I know', x + w / 2, y + h / 2 + 24, { size: 70, serif: true, col: P.cream, align: 'center', a: .42 });
          const sk = expoOut(span(t, tCl - .1, tCl + .5)); if (sk > 0) { ctx.fillStyle = rgba(P.cream, .8); ctx.fillRect(x + w / 2 - 130, y + h / 2 - 1, 260 * sk, 2.5); }
          ctx.restore(); }
        caps(ctx, 'NOT CLAIMED: TO KNOW', 960, 736, span(t, tKn - .15, tKn + .4), { size: 30, col: GOLD.lit, align: 'center', spacing: .24 });
      }
    } };
  return [S1, C1, S3];
}
