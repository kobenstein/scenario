// Film 111 · P2 · Kapitel 4 (Lösung) · 4.01–4.45 · 8:43–11:08 (MR3 → MR4 = Paketgrenze). Anchors: row ids + spoken words only.
//   K1  '4.01'  MR3 HARD CUT: the pilot room of 3.56/3.57, the empty chair at the same screen place; you walk in and sit down, the room
//               warms: MAKE SURE IT'S YOU                                                              → pull out of the pilot window
//   K2  '4.02'  (4.02–4.06) the office block of 3.50: a gold route from the door into the lit window: GET INTO THE PILOT · the sill becomes
//               the waiting line to a RESULT report, struck: DON'T WAIT FOR IT · your hand rises: ASK TO BE IN IT · pan to another block,
//               every window goes dark: NO PILOT? · one window lights: RUN YOUR OWN                     → portal into that window
//   K3  '4.07'  (4.07–4.09) your desk: the folder slides to the disc, the toy block is pushed aside (struck), a sheet comes back · the sheet
//               up close: gold highlights SHINES, one hollow wobbling line BLUFFS · it flies into the month strip, N lights → iris out of N
//   K4  '4.10'  your office block, a long dark hall, cyan blocks with nobody in them behind; the small room at the end lights → portal
//   K5  '4.11'  (4.11–4.21) the checking room: three people, one screen · WEEKS vs 2 DAYS · ticks · STARTLING · the spring dips ringed ·
//               WOW 4.16 ten cyan pages fan out of the screen · SEND · CAN ≈ 50 % · line by line, one number ringed, fixed · the ghost
//               report flies to a customer and rewinds                                                → pull into one window of the city
//   K6  '4.22'  (4.22–4.32) the city: windows light, one checker in each · the law document + seal (EU A.I. ACT) · D lights, 2 DEC · three
//               cards, a disc and a watcher each · the arrow into the EUROPE frame · the disc sorts into two piles · a hand stops a card ·
//               the card hangs, three cards over three people turn: A JOB · A HOME · A PLACE AT A SCHOOL      → portal into the school card
//   K9  '4.33'  (4.33–4.34) Clark backlit by the disc (as H.02), name card, tag SLEEP · the disc builds, a gold hand rests on its rim → iris
//   K10 '4.35'  (4.35–4.39) Marcus at a lectern · bottle and disc under one seal · the bulb wire, Marcus at the WON'T end · the wire
//               straightens into the timeline: two pins (2027 / far right) · both lines drop to one small person      → iris out of you
//   K12 '4.40'  (4.40–4.45) the report with an empty line · your gold signature · the disc carries 5 weeks of tiles · BLAME falls through
//               the disc onto the line · the light pad flips behind · its next sheet faces us, the pen strokes L→R on y≈522 → MR4 cut
import * as K from '../lib/f111_p2.mjs';
import { S11_CHAIR } from './p2_k3b.mjs';   // MR3 rhyme: the same chair at the same place
const { W, H, P, GOLD, CYAN, PAPER, STEEL, INK, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, T, lin, rad, capsW, measure } = K;
const { eo, qo, so, ei, sp, co, env, cam, ground, cap, ser, card, glow } = K;
export const ROWS = ["4.01", "4.02", "4.03", "4.04", "4.05", "4.06", "4.07", "4.08", "4.09", "4.10", "4.11", "4.12", "4.13", "4.14", "4.15", "4.16", "4.17", "4.18", "4.19", "4.20", "4.21", "4.22", "4.23", "4.24", "4.25", "4.26", "4.27", "4.28", "4.29", "4.30", "4.31", "4.32", "4.33", "4.34", "4.35", "4.36", "4.37", "4.38", "4.39", "4.40", "4.41", "4.42", "4.43", "4.44", "4.45"];

// ---------------------------------------------------------------- anchors, camera, captions
const G = (s, ph, from) => { try { const x = s.T.G(ph, 0, from); return x; } catch { console.warn('[p2_k4] phrase not found: ' + ph); return from + .5; } };
// caption words from the spoken row: entries 'WORD' (searched in order), [text, search|time|null, col]
function words(s, row, list) {
  let tt = s.R[row] - .25; const end = s.e(row) + .6;
  return list.map((w) => {
    const [txt, q, col] = Array.isArray(w) ? w : [w];
    let x;
    if (typeof q === 'number') x = q;
    else { try { x = s.T.G(String(q ?? txt).toLowerCase(), 0, tt - .03); } catch { x = tt + .3; } if (x > end) x = tt + .3; }
    tt = Math.max(tt, x); return [txt, x, col];
  });
}
const say = (ctx, t, ws, tout = Infinity, o = {}) => K.spoken(ctx, t, ws, o.x ?? 960, o.y ?? 800, tout, { size: o.size ?? 30, align: o.align ?? 'center', col: o.col ?? P.cream });
const camKeys = (t, KS) => ({ cx: K.keys(t, KS.map((k) => [k[0], k[1]])), cy: K.keys(t, KS.map((k) => [k[0], k[2]])), z: K.zkeys(t, KS.map((k) => [k[0], k[3]])) });
const toS = (c, x, y) => [960 + (x - c.cx) * c.z, 540 + (y - c.cy) * c.z];
const memo = (f) => { let v = null; return (s) => v || (v = f(s)); };
// point at u (0..1, by length) along a polyline
function along(pts, u) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const d = L[L.length - 1] * clamp(u); let i = 1; while (i < pts.length - 1 && L[i] < d) i++;
  const f = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)];
}
// text bars of a document (ink lines on paper), widths from a seed
function bars(ctx, x, y, w, n, gap, o = {}) {
  const r = K.prng(o.seed ?? 7); ctx.save(); ctx.fillStyle = o.col ?? rgba(PAPER.ink2, .5);
  for (let i = 0; i < n; i++) { const L = w * (i === n - 1 ? .5 : .72 + r() * .28); ctx.fillRect(x, y + i * gap, L * clamp(o.u ?? 1), o.h ?? 4); }
  ctx.restore();
}

// ================================================================ K1 · 4.01 · the pilot room: you sit down in that chair
const CH = S11_CHAIR, K1CAM0 = [CH.cam[0] + 8, CH.cam[1], CH.cam[2] * 1.008];   // = the last framing of 3.57
function pilotRoom(ctx, t, o = {}) {
  const wu = o.wu ?? 0;
  K.room(ctx, t, { floor: 860, warm: .35 + .5 * wu });
  K.nightWin(ctx, t, 1360, 140, 300, 340);
  K.desk(ctx, 300, 1100, 860, 620, { warm: .4 + .4 * wu });
  K.deskLamp(ctx, t, 1010, 637, 180, 1, -1);
  ctx.fillStyle = '#121a44'; ctx.fillRect(420, 560, 80, 74); K.machine(ctx, 460, 500, 50, t, { pupil: false });
  K.sheet(ctx, 720, 512, 190, 236, { rot: -.05, thick: .8, seed: 5 });
  glow(ctx, CH.x, CH.floor - CH.h * .3, CH.h * .9, .32 + .25 * wu, GOLD.lit);
  K.chair(ctx, CH.x, CH.floor, CH.h, { dir: -1, rim: GOLD.lit });
  if (o.yx != null) K.fig(ctx, o.yx, CH.floor, CH.h, t, { who: 'you', walk: o.ph ?? 0, wa: o.wa ?? 0, sit: o.sit ?? 0, dir: -1, look: o.look ?? 0 });
}
const an1 = memo((s) => { const r1 = s.R['4.01']; return { r1, w0: r1 - 1.32, w1: r1 - .14, s0: r1 - .16, you: G(s, 'you', r1 + .3), e1: s.e('4.01') }; });
// your walk + sit at time t (shared by K1 and the miniature in K2's pilot window)
function youIn(t, A) {
  const u = span(t, A.w0, A.w1), x0 = 2080, x1 = CH.x - 66, xw = lerp(x0, x1, u * (2 - u)), su = so(t, A.s0, .62);
  return { yx: lerp(xw, CH.x + 16, su), ph: (x0 - xw) / (CH.h * .13), wa: 1 - sp(t, A.w1 - .2, .3), sit: su, look: .15 * su, wu: so(t, A.s0 + .1, 1.1) };
}
const K1CAM = (t, A) => camKeys(t, [[A.w0 - .2, ...K1CAM0], [A.w0 + .7, K1CAM0[0] + 6, 641, K1CAM0[2] * 1.004], [A.you + .2, 1150, 620, 1.03], [A.e1 + .6, 1110, 600, .99]]);
function K1(Tm, R) {
  return {
    id: '4.01', pre: K.midroll(Tm, R, 3, '4.01'),
    out: { k: 'pull', lead: .5, dur: 1.05, ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 3, win: (t, s) => { const c = K2CAM(t, an2(s)), [x, y] = toS(c, PI[0], PI[1]); return [x, y, PI[2] * c.z, PI[3] * c.z]; } },
    draw(ctx, t, s) {
      const A = an1(s), c = K1CAM(t, A);
      cam(ctx, c.cx, c.cy, c.z, () => pilotRoom(ctx, t, youIn(t, A)));
      say(ctx, t, words(s, '4.01', ['MAKE', 'SURE', "IT'S", ['YOU', 'you', GOLD.lit]]), A.e1 + .15);
    },
  };
}

// ================================================================ K2 · 4.02–4.06 · the office block: route · waiting line · hand · no pilot · your window
const BA = { x: 300, y: 60, w: 1100, h: 960, cols: 10, rows: 7 };   // = 3.50's block (pilot window [4, 8])
const BB = { x: 1840, y: 210, w: 840, h: 810, cols: 7, rows: 6 };   // another company: no pilot
const bWin = (B, r, c) => { const top = B.h * .06, gf = B.h * .1, fh = (B.h - top - gf) / B.rows, cw = B.w / B.cols, ww = cw * .58, wh = fh * .56; return [B.x + c * cw + (cw - ww) / 2, B.y + top + r * fh + (fh - wh) * .45, ww, wh]; };
const bFloor = (B, r) => B.y + B.h * .06 + (r + 1) * (B.h - B.h * .16) / B.rows;
const inset = ([x, y, w, h]) => { const ih = w * 9 / 16; return [x, y + (h - ih) / 2, w, ih]; };
const PIL = [4, 8], MINE = [3, 4], PW = bWin(BA, ...PIL), PI = inset(PW), MW = bWin(BB, ...MINE);
const ROUTE = [[BA.x + BA.w * .5, BA.y + BA.h - 6], [BA.x + BA.w * .5, bFloor(BA, 4) - 2], [PW[0] + PW[2] / 2, bFloor(BA, 4) - 2], [PW[0] + PW[2] / 2, PW[1] + PW[3] + 2]];
const RES = { x: 150, y: 590, w: 150, h: 196 }, WAITY = PW[1] + PW[3] + 14;
const an2 = memo((s) => { const R = s.R, g = (ph, row) => G(s, ph, R[row] - .3);
  return { t02: R['4.02'], into: g('into', '4.02'), pilot: g('pilot', '4.02'), e02: s.e('4.02'), t03: R['4.03'], wait: g('wait', '4.03'), result: g('result', '4.03'), e03: s.e('4.03'),
    t04: R['4.04'], ask: g('ask', '4.04'), e04: s.e('4.04'), t05: R['4.05'], nop: g('pilot where', '4.05'), work: g('work', '4.05'), e05: s.e('4.05'),
    t06: R['4.06'], run: g('run', '4.06'), own: g('own', '4.06'), e06: s.e('4.06'), t07: R['4.07'] }; });
const K2CAM = (t, A) => { const mx = MW[0] + MW[2] / 2, my = MW[1] + MW[3] / 2;
  return camKeys(t, [[A.t02 - .5, 1000, 690, 1.25], [A.t02 + .9, 990, 700, 1.22], [A.t03 + .05, 920, 690, 1.1], [A.t03 + 1.0, 770, 665, .95], [A.t04 - .15, 800, 662, .97],
    [A.ask + .55, 1150, 645, 1.5], [A.t05 - .25, 1215, 636, 1.47], [A.nop + .75, 2230, 610, .96], [A.t06 - .1, 2236, 606, .98], [A.t07 - .3, mx, my, 2.7], [A.t07 + .6, mx, my, 3.4]]); };
function K2(Tm, R) {
  return {
    id: '4.02', pre: 0,
    out: { k: 'portal', lead: .4, dur: .9, radius: 3, win: (t, s) => { const c = K2CAM(t, an2(s)), [x, y] = toS(c, MW[0], MW[1]); return [x, y, MW[2] * c.z, MW[3] * c.z]; } },
    draw(ctx, t, s) {
      const A = an2(s), A1 = an1(s), c = K2CAM(t, A), dark = so(t, A.nop - .15, 1.0);
      ground(ctx, t, { glow: [toS(c, 1235, 640)[0], toS(c, 1235, 640)[1], 1000, .32], stars: 80 });
      cam(ctx, c.cx, c.cy, c.z, () => {
        // ---- block A (3.50's), the pilot window shows the pilot room (the miniature of K1 = the pull lands on it)
        K.block(ctx, BA.x, BA.y, BA.w, BA.h, { cols: BA.cols, rows: BA.rows, lit: (r, cc) => (r === PIL[0] && cc === PIL[1] ? [0, 'gold'] : (r * 7 + cc * 3) % 11 === 0 ? [.12, 'gold'] : [0, 'gold']) });
        ctx.save(); ctx.beginPath(); ctx.rect(PW[0], PW[1], PW[2], PW[3]); ctx.clip(); ctx.translate(PI[0], PI[1]); ctx.scale(PI[2] / W, PI[2] / W);
        const c1 = K1CAM(t, A1); cam(ctx, c1.cx, c1.cy, c1.z, () => pilotRoom(ctx, t, youIn(t, A1))); ctx.restore();
        const ping = Math.exp(-Math.max(0, t - A.pilot - .05) * 3) * sp(t, A.pilot - .1, .15) + .6 * Math.exp(-Math.max(0, t - A.ask - .25) * 2.5) * sp(t, A.ask, .25);
        glow(ctx, PW[0] + PW[2] / 2, PW[1] + PW[3] / 2, 150, .3 + .35 * ping, GOLD.lit);
        // ---- 4.02 the route: from the door up the stairwell, along floor 4, into the lit window (a gold dot = you)
        const ru = qo(t, A.t02 - .25, 1.05), ra = 1 - so(t, A.t03 + .3, .6);
        ctx.save(); ctx.globalAlpha *= ra; const hd = K.pline(ctx, ROUTE, ru, { col: GOLD.mark, w: 4, glow: 10 });
        if (ru > 0 && ru < 1) { glow(ctx, hd[0], hd[1], 26, .6, GOLD.lit); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(hd[0], hd[1], 6, 0, 7); ctx.fill(); }
        ctx.restore();
        const lx = BA.x + BA.w + 40, la = 1 - so(t, A.t03 - .1, .5);
        ctx.save(); ctx.globalAlpha *= la; K.pline(ctx, [[PW[0] + PW[2] + 6, PW[1] + PW[3] / 2], [lx - 12, PW[1] + PW[3] / 2]], sp(t, A.pilot - .15, .35), { col: rgba(GOLD.lit, .7), w: 2 });
        ser(ctx, t, 'PILOT', lx, PW[1] + PW[3] / 2 + 16, 64, A.pilot - .05, Infinity, { glow: true }); ctx.restore();
        // ---- 4.03 the sill becomes the waiting line (dashed, marching) to a RESULT report far left; the report is struck
        const wu = co(t, A.t03 - .2, 1.0), wout = so(t, A.ask - .3, .6), xEnd = lerp(PW[0] - 4, RES.x + RES.w / 2 + 6, wu);
        if (wu > 0 && wout < 1) {
          ctx.save(); ctx.globalAlpha *= 1 - wout; ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.setLineDash([12, 12]); ctx.lineDashOffset = t * 14;
          ctx.beginPath(); ctx.moveTo(PW[0] - 4, WAITY); ctx.lineTo(xEnd, WAITY); ctx.stroke(); ctx.setLineDash([]);
          const ru2 = co(t, A.t03 + .45, .6), dim = so(t, A.result + .25, .5);
          if (ru2 > 0) { const bob = Math.sin(t * 1.6) * 3;
            card(ctx, RES.x, RES.y + (1 - ru2) * 40 + bob, RES.w, RES.h, { a: clamp(ru2 * 2), scale: lerp(.6, 1, ru2), thick: 2, face: (cc, w, h) => {
              T(cc, 'RESULT', w * .5, h * .2, { size: 22, weight: 700, col: mixHex(PAPER.ink, STEEL.base, dim), align: 'center', spacing: .16 });
              bars(cc, w * .14, h * .36, w * .72, 5, h * .1, { seed: 31, col: rgba(PAPER.ink2, .45) });
              cc.fillStyle = rgba(STEEL.deep, .25 * dim); cc.fillRect(0, 0, w, h);
            } });
            K.strike(ctx, RES.x - 64, RES.y - RES.h * .3 + bob, RES.x + 64, sp(t, A.result - .05, .4), { w: 5 });
          }
          ctx.restore();
        }
        // ---- block B (another company): its few lights go out, every window dark; then YOUR window lights (desk lamp + a small disc)
        const mine = so(t, A.run - .12, .45);
        K.block(ctx, BB.x, BB.y, BB.w, BB.h, { cols: BB.cols, rows: BB.rows, tone: ['#1d2558', '#0c1236'], lit: (r, cc) => {
          const i = (r * 5 + cc * 3) % 9; if (r === MINE[0] && cc === MINE[1]) return [0, 'gold'];
          return i === 0 || i === 4 ? [.28 * (1 - sp(t, A.nop - .2 + (r + cc) * .07, .25)), 'gold'] : [0, 'gold']; } });
        ctx.save(); ctx.beginPath(); ctx.rect(MW[0], MW[1], MW[2], MW[3]); ctx.clip();
        ctx.fillStyle = lin(ctx, 0, MW[1], 0, MW[1] + MW[3], [[0, mixHex('#141a40', '#7a5a34', mine)], [1, mixHex('#0b1030', '#3a2a22', mine)]]); ctx.fillRect(MW[0], MW[1], MW[2], MW[3]);
        ctx.globalAlpha *= mine; glow(ctx, MW[0] + MW[2] * .28, MW[1] + MW[3] * .45, MW[2] * .9, .5, GOLD.lit);
        ctx.fillStyle = '#1a1430'; ctx.fillRect(MW[0], MW[1] + MW[3] * .72, MW[2], 3); K.machine(ctx, MW[0] + MW[2] * .7, MW[1] + MW[3] * .6, 4, t, { pupil: false });
        ctx.restore();
        glow(ctx, MW[0] + MW[2] / 2, MW[1] + MW[3] / 2, 120, .45 * mine, GOLD.lit);
        const dsh = sp(t, A.nop + .15, .5) * (1 - mine);
        if (dsh > 0) { ctx.save(); ctx.globalAlpha *= dsh; ctx.setLineDash([6, 5]); ctx.lineDashOffset = -t * 8; ctx.strokeStyle = rgba(P.cream, .9); ctx.lineWidth = 3; ctx.strokeRect(MW[0] - 4, MW[1] - 4, MW[2] + 8, MW[3] + 8); ctx.restore(); }
        K.qmark(ctx, t, MW[0] + MW[2] / 2, MW[1] - 22, 84, sp(t, A.nop + .3, .5) * (1 - so(t, A.run - .2, .4)));
      });
      // ---- 4.04 your hand rises into the frame (foreground) toward the pilot window
      const hu = co(t, A.t04 - .25, .55) * (1 - qo(t, A.t05 - .45, .55));
      if (hu > 0) { const wave = .07 * Math.sin((t - A.ask) * 6.5) * env(t, A.ask, A.e04 + .2, .3, .3);
        K.hand(ctx, lerp(1330, 1300, hu), lerp(1240, 840, hu), -Math.PI / 2 + .16 + wave, 150, t, { a: clamp(hu * 2.5) }); }
      // ---- captions
      say(ctx, t, words(s, '4.02', ['GET', 'INTO', 'THE', 'PILOT']).map(([w, x, c], i) => [w, Math.max(x, A.t02 + .56 + i * .06), c]), A.e02 + .2);
      say(ctx, t, words(s, '4.03', ["DON'T", 'WAIT', 'FOR', ['IT', 'its']]), A.e03 + .2);
      say(ctx, t, words(s, '4.04', ['ASK', 'TO', 'BE', 'IN', 'IT']), A.e04 + .25);
      say(ctx, t, words(s, '4.05', ['NO', 'PILOT?']), A.e05 + .25);
      say(ctx, t, words(s, '4.06', ['RUN', ['YOUR', 'your', GOLD.lit], 'OWN']), A.t07 - .35);
    },
  };
}

// ================================================================ K3 · 4.07–4.09 · your desk: a real piece of your job · shines / bluffs · your page, N
const DESK = 700, DISC = { x: 1390, y: 560, r: 46 }, TOY = { x: 1150, s: 70 }, SHEET = { x: 760, y: 470, w: 300, h: 380 };
const an3 = memo((s) => { const R = s.R, g = (ph, row) => G(s, ph, R[row] - .3);
  return { a: R['4.07'], hand: g('hand the', '4.07'), real: g('real piece', '4.07'), job: g('job', '4.07'), not: g('not a toy', '4.07'), toy: g('toy', '4.07'), question: g('question', '4.07'),
    check: g('check what', '4.07'), comes: g('comes back', '4.07'), back: g('back', R['4.07'] + 4.5), e07: s.e('4.07'), t08: R['4.08'], shines: g('shines', '4.08'), bluffs: g('bluffs', '4.08'), e08: s.e('4.08'),
    t09: R['4.09'], page: g('page', '4.09'), next: g('next november', '4.09'), nov: g('november', '4.09'), e09: s.e('4.09'), t10: R['4.10'] }; });
// folder x: slides right (hand), creeps, pushes the toy aside on "toy" (contact at x 965 = toy's left edge − half the folder), goes into the disc
const folderX = (t, A) => 430 + 470 * co(t, A.hand + .05, 1.1) + 40 * so(t, A.real + .3, .9) + 70 * co(t, A.toy - .1, .35) + 320 * qo(t, A.question + .2, .75);
const STRIP = { y: 250, k: 1.55, x0: 640, step: 56 }, NPOS = [976 + (STRIP.x0 + STRIP.step * 10.5 - 976) * STRIP.k, STRIP.y];
const K3CAM = (t, A) => camKeys(t, [[A.a - .45, 960, 560, 1.0], [A.check, 990, 560, 1.03], [A.t08 - .15, 900, 545, 1.25], [A.t08 + .5, SHEET.x, 533, 1.75], [A.bluffs + .55, SHEET.x + 6, 536, 1.78],
  [A.t09 + .5, 960, 560, 1.02], [A.e09 + .6, 960, 556, 1.04]]);
function K3(Tm, R) {
  return {
    id: '4.07', pre: 0,
    out: { k: 'iris', lead: .5, dur: 1.0, c: [NPOS[0], NPOS[1] - 12, 26] },
    draw(ctx, t, s) {
      const A = an3(s), c = K3CAM(t, A), pg = so(t, A.t09 - .1, .85);   // pg: the sheet flies into the N tab
      cam(ctx, c.cx, c.cy, c.z, () => {
        K.room(ctx, t, { floor: 1000, warm: .55 });
        K.nightWin(ctx, t, 1560, 120, 260, 300);
        const ty = K.desk(ctx, -300, 2220, DESK + 400, 1111, { warm: .75 });
        K.deskLamp(ctx, t, 250, ty, 330, 1, 1);
        glow(ctx, 560, ty - 60, 620, .22, GOLD.lit);
        // ---- the disc on its stand (thinks while the folder is inside)
        const think = env(t, A.question + .5, A.comes + .1, .4, .4);
        ctx.fillStyle = '#121a44'; ctx.fillRect(DISC.x - 34, DISC.y + 50, 68, ty - DISC.y - 50); ctx.fillRect(DISC.x - 60, ty - 8, 120, 8);
        K.machine(ctx, DISC.x, DISC.y, DISC.r * (1 + .06 * think * Math.sin(t * 9)), t, { pupil: false, think: .2 + .8 * think });
        // ---- the toy block: pushed aside on "toy", tumbles off the desk front; TOY QUESTION struck
        const hit = A.toy - .05, ku = co(t, hit, .6), fall = ei(t, hit + .45, .55);
        if (fall < 1) { ctx.save(); ctx.translate(TOY.x + 150 * ku + 60 * fall, ty - TOY.s / 2 + 420 * fall * fall); ctx.rotate(1.35 * ku + .8 * fall); ctx.globalAlpha *= 1 - fall;
          ctx.fillStyle = lin(ctx, -TOY.s / 2, -TOY.s / 2, TOY.s / 2, TOY.s / 2, [[0, PAPER.lit], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-TOY.s / 2, -TOY.s / 2, TOY.s, TOY.s, 8); ctx.fill();
          ctx.strokeStyle = rgba(STEEL.base, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-TOY.s / 2 + 7, -TOY.s / 2 + 7, TOY.s - 14, TOY.s - 14, 5); ctx.stroke();
          T(ctx, '?', 0, TOY.s * .22, { size: TOY.s * .62, serif: true, col: STEEL.base, align: 'center' }); ctx.restore(); }
        // ---- the folder (a real piece of your job): your gold hand slides it to the disc, it goes into the light
        const fx = folderX(t, A), inS = so(t, A.question + .25, .55), fa = 1 - inS;
        if (fa > 0) { const fw = 300 * lerp(1, .3, inS), fh = 214 * lerp(1, .3, inS);
          card(ctx, fx, ty - fh / 2 - 4, fw, fh, { a: fa * clamp((t - A.a + .5) * 3), thick: 7 * (1 - inS), face: (cc, w, h) => {
            cc.fillStyle = rgba(PAPER.edge, .9); cc.fillRect(w * .06, h * .08, w * .3, h * .12);
            T(cc, 'Q3', w * .21, h * .175, { size: h * .1, weight: 700, col: PAPER.ink, align: 'center' });
            bars(cc, w * .1, h * .34, w * .8, 5, h * .11, { seed: 12, h: Math.max(2, h * .028) });
            cc.strokeStyle = rgba(PAPER.ink2, .4); cc.lineWidth = 1.5; cc.strokeRect(w * .58, h * .62, w * .3, h * .24);
          } });
          const hu = co(t, A.a - .3, .5) * (1 - so(t, A.question - .3, .5));
          if (hu > 0) K.hand(ctx, fx - 150 - (1 - hu) * 300, ty - 80, -.08, 100, t, { a: clamp(hu * 2.5) });
        }
        const tl = env(t, A.not - .15, A.check + .2, .35, .4);
        if (tl > 0) { ctx.save(); ctx.globalAlpha *= tl; cap(ctx, t, 'TOY QUESTION', TOY.x + 30, ty - 262, A.not - .1, Infinity, { size: 24, align: 'center', col: INK.sub });
          K.pline(ctx, [[TOY.x + 30, ty - 248], [TOY.x + 60, ty - 80]], sp(t, A.not, .3), { col: rgba(P.cream, .35), w: 1.5 });
          K.strike(ctx, TOY.x - 92, ty - 270, TOY.x + 152, sp(t, A.question - .05, .4), { w: 4 }); ctx.restore(); }
        // ---- the sheet comes back out of the disc (check what comes back), your hand takes it; 4.08 shines / bluffs; 4.09 flies to N
        const su = co(t, A.check - .15, 1.0);
        if (su > 0) {
          const sx = lerp(DISC.x - 40, SHEET.x, su), sy = lerp(DISC.y + 10, SHEET.y, su) + Math.sin(t * 1.2) * 2 * su, k = lerp(.22, 1, su);
          ctx.save(); ctx.globalAlpha *= pg > 0 ? 0 : 1; card(ctx, sx, sy, SHEET.w * k, SHEET.h * k, { rot: lerp(.12, -.02, su), a: clamp(su * 3), thick: 2, face: (cc, w, h) => sheetFace(cc, w, h, t, A) }); ctx.restore();
          const hu = co(t, A.comes - .2, .5) * (1 - so(t, A.t08 - .1, .4));
          if (hu > 0) K.hand(ctx, sx - SHEET.w / 2 - 90 - (1 - hu) * 200, sy + 60, -.05, 92, t, { a: clamp(hu * 2.5) });
        }
      });
      // ---- 4.08 labels at the sheet (screen space, follow the camera)
      const [lx, ly] = toS(c, SHEET.x + SHEET.w / 2 + 26, SHEET.y);
      cap(ctx, t, 'SHINES', lx, ly - 60, A.shines - .05, A.t09 - .05, { size: 26, gold: true });
      cap(ctx, t, 'BLUFFS', lx, ly + 66, A.bluffs - .05, A.t09 - .05, { size: 26, col: STEEL.lit });
      // ---- 4.09 the month strip returns (screen space); the sheet flies into N, N lights
      const sa = so(t, A.t09 + .15, .6);
      if (sa > 0) {
        ctx.save(); ctx.globalAlpha *= sa; ctx.translate(976, STRIP.y); ctx.scale(STRIP.k, STRIP.k); ctx.translate(-976, -STRIP.y);
        K.monthStrip(ctx, t, { y: STRIP.y, x0: STRIP.x0, step: STRIP.step });
        const nl = sp(t, A.page - .1, .4), ncx = STRIP.x0 + STRIP.step * 10.5;   // N lights (its own gold bar + letter, no neighbour lit)
        if (nl > 0) { ctx.fillStyle = rgba(GOLD.mark, .9 * nl); ctx.fillRect(ncx - STRIP.step * .38, STRIP.y + 20, STRIP.step * .76 * expoOut(nl), 4); T(ctx, 'N', ncx, STRIP.y + 8, { size: 22, weight: 600, col: GOLD.core, align: 'center', a: nl }); }
        ctx.restore(); glow(ctx, NPOS[0], NPOS[1] - 6, 90, .45 * nl, GOLD.lit);
      }
      if (pg > 0 && pg < 1) { const [sx, sy] = toS(c, SHEET.x, SHEET.y + Math.sin(t * 1.2) * 2), q = pg, x = lerp(sx, NPOS[0], q), y = lerp(sy, NPOS[1] - 10, q) - Math.sin(Math.PI * q) * 120, sc = Math.exp(lerp(Math.log(c.z), Math.log(40 / SHEET.w), q));
        card(ctx, x, y, SHEET.w, SHEET.h, { scale: sc, a: 1 - sp(q, .8, .2), rot: -.02 * (1 - q), thick: 2 * (1 - q), face: (cc, w, h) => sheetFace(cc, w, h, t, A) }); }
      // ---- captions
      say(ctx, t, words(s, '4.07', ['A', 'REAL', 'PIECE', 'OF', ['YOUR', 'your', GOLD.lit], 'JOB']), A.not - .2);
      say(ctx, t, words(s, '4.07', [['NOT', 'not a toy'], 'A', 'TOY', 'QUESTION']), A.check - .15);
      say(ctx, t, words(s, '4.07', [['CHECK', 'check what'], 'WHAT', 'COMES', ['BACK', 'back.']]), A.t08 + .1);
      say(ctx, t, words(s, '4.08', [['WHERE', 'where it shines'], 'IT', ['SHINES', 'shines', GOLD.lit]]), A.bluffs - .3);
      say(ctx, t, words(s, '4.08', [['WHERE', 'where it bluffs'], ['IT', 'it bluffs'], ['BLUFFS', 'bluffs', STEEL.lit]]), A.t09);
      say(ctx, t, words(s, '4.09', [['YOUR', 'your', GOLD.lit], ['PAGE', 'page'], ['·', 'page'], 'NEXT', 'NOVEMBER']), A.t10 - .4);
    },
  };
}
// the returned sheet: seven lines; four get gold highlights (shines), one turns hollow and wobbles (bluffs)
function sheetFace(cc, w, h, t, A) {
  T(cc, 'RESULT', w * .1, h * .1, { size: h * .045, weight: 700, col: PAPER.ink2, spacing: .16 });
  const n = 7, x0 = w * .1, gw = w * .8, y0 = h * .2, gap = h * .1, bh = h * .03, Ls = [.92, .78, .86, .7, .9, .8, .55], gold = [0, 1, 3, 5], bad = 4;
  for (let i = 0; i < n; i++) {
    const y = y0 + i * gap, L = gw * Ls[i];
    const g = gold.includes(i) ? so(t, A.shines - .25 + gold.indexOf(i) * .12, .4) : 0;
    if (g > 0) { cc.fillStyle = rgba(GOLD.mark, .5 * g); cc.fillRect(x0 - 6, y - bh * .9, (L + 12) * g, bh * 2.8); }
    if (i === bad) {
      const b = so(t, A.bluffs - .2, .4), wob = b * h * .006;
      cc.fillStyle = rgba(PAPER.ink2, .5 * (1 - b)); cc.fillRect(x0, y, L, bh);
      if (b > 0) { cc.strokeStyle = rgba(STEEL.base, .95 * b); cc.lineWidth = Math.max(1.2, h * .005); cc.beginPath();
        for (let k = 0; k <= 24; k++) { const xx = x0 + L * k / 24, yy = y + Math.sin(k * 1.3 + t * 7) * wob; k ? cc.lineTo(xx, yy) : cc.moveTo(xx, yy); }
        for (let k = 24; k >= 0; k--) { const xx = x0 + L * k / 24, yy = y + bh + Math.sin(k * 1.3 + t * 7 + 1) * wob; cc.lineTo(xx, yy); } cc.closePath(); cc.stroke(); }
    } else { cc.fillStyle = rgba(PAPER.ink2, .55); cc.fillRect(x0, y, L, bh); }
  }
}


// ================================================================ K4 · 4.10 · your office block: the long dark hall, cyan blocks with nobody in them, the room at the end
const BC = { x: 160, y: 420, w: 1600, h: 590, cols: 16, rows: 4 }, BC_FH = (BC.h * .84) / BC.rows;
const HALL = { y0: BC.y + BC.h * .06 + BC_FH, y1: BC.y + BC.h * .06 + 2 * BC_FH };
const ROOM = (() => { const w = 200, h = 112.5; return [BC.x + BC.w - w - 14, HALL.y0 + (BC_FH - h) / 2, w, h]; })();
const TOWERS = [[110, 150, 300], [520, 250, 250], [1130, 80, 340], [1600, 210, 290]];   // [x, top, w], bottoms at 940 (background layer)
const an4 = memo((s) => { const R = s.R, g = (ph, row) => G(s, ph, R[row] - .3);
  return { a: R['4.10'], companies: g('companies with', '4.10'), nobody: g('nobody', '4.10'), payroll: g('payroll', '4.10'), business: g('business', '4.10'),
    youre: g('youre in', '4.10'), small: g('small room', '4.10'), room: g('room at', '4.10'), hall: g('hall', '4.10'), e10: s.e('4.10'), t11: R['4.11'] }; });
const RC = [ROOM[0] + ROOM[2] / 2, ROOM[1] + ROOM[3] / 2];
const K4CAM = (t, A) => camKeys(t, [[A.a - .9, 960, 610, .8], [A.business + .2, 1040, 632, .9], [A.youre + .35, 1290, 642, 1.05], [A.hall + .15, RC[0], RC[1], 2.35], [A.t11 + .4, RC[0], RC[1], 3.1]]);
function towers(ctx, t, biz) {
  TOWERS.forEach(([x, top, w], k) => {
    const bot = 940; ctx.fillStyle = lin(ctx, 0, top, 0, bot, [[0, '#16205a'], [1, '#0a1034']]); ctx.fillRect(x, top, w, bot - top);
    ctx.fillStyle = rgba(CYAN.body, .25); ctx.fillRect(x, top, w, 2);
    const cols = Math.round(w / 34), rows = Math.round((bot - top) / 40), r = K.prng(300 + k);
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      const fl = .5 + .5 * Math.sin(t * (1.3 + r() * 1.5) + r() * 6), a = (.22 + .3 * r()) * (.75 + .25 * fl) * (1 + .7 * biz);
      ctx.fillStyle = rgba(CYAN.core, Math.min(.85, a)); ctx.fillRect(x + 10 + j * (w - 14) / cols, top + 16 + i * 40, (w - 14) / cols - 10, 18);
    }
    glow(ctx, x + w / 2, (top + bot) / 2, w * 1.3, .1 + .12 * biz, CYAN.body);
  });
  // business between them: small cyan dots on arcs, no people anywhere
  if (biz > 0) for (let i = 0; i < 14; i++) { const a = TOWERS[i % 4], b = TOWERS[(i + 1 + (i % 2)) % 4], u = ((t * .45 + i * .37) % 1);
    const x = lerp(a[0] + a[2] / 2, b[0] + b[2] / 2, u), y = lerp(a[1] + 90, b[1] + 90, u) - Math.sin(Math.PI * u) * 120;
    ctx.fillStyle = rgba(CYAN.core, .8 * biz * Math.sin(Math.PI * u)); ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); }
}
function K4(Tm, R) {
  return {
    id: '4.10', pre: .3,
    out: { k: 'portal', lead: .5, dur: 1.0, radius: 2, win: (t, s) => { const c = K4CAM(t, an4(s)), [x, y] = toS(c, ROOM[0], ROOM[1]); return [x, y, ROOM[2] * c.z, ROOM[3] * c.z]; } },
    draw(ctx, t, s) {
      const A = an4(s), c = K4CAM(t, A), lit = so(t, A.small - .3, .55), biz = env(t, A.nobody - .3, A.youre + .4, .5, .6) * .8 + .2;
      ground(ctx, t, { glow: [960, 470, 1100, .3], stars: 90 });
      cam(ctx, lerp(960, c.cx, .5), lerp(560, c.cy, .5), Math.sqrt(c.z), () => towers(ctx, t, biz));
      cam(ctx, c.cx, c.cy, c.z, () => {
        K.block(ctx, BC.x, BC.y, BC.w, BC.h, { cols: BC.cols, rows: BC.rows, tone: ['#1b2254', '#0b1133'], lit: () => [0, 'gold'] });
        // the long dark hall (cut open): doors, lamps off; the room at its end lights and spills gold along the floor
        const hx0 = BC.x + 24, hx1 = ROOM[0] - 8, hy0 = HALL.y0 + 6, hy1 = HALL.y1 - 4;
        ctx.fillStyle = lin(ctx, 0, hy0, 0, hy1, [[0, '#0d1131'], [1, '#080b24']]); ctx.fillRect(hx0, hy0, hx1 - hx0, hy1 - hy0);
        for (let i = 0; i < 9; i++) { const dx = hx0 + 70 + i * 150; ctx.fillStyle = '#131a48'; ctx.fillRect(dx, hy0 + 24, 42, hy1 - hy0 - 26); ctx.fillStyle = rgba(P.blue1, .3); ctx.fillRect(dx + 34, hy0 + 62, 3, 7); }
        for (let i = 0; i < 12; i++) { ctx.fillStyle = '#1c2456'; ctx.fillRect(hx0 + 40 + i * 116, hy0, 28, 5); }
        ctx.fillStyle = lin(ctx, hx1 - 640, 0, hx1, 0, [[0, rgba(GOLD.lit, 0)], [1, rgba(GOLD.lit, .3 * lit)]]); ctx.fillRect(hx1 - 640, hy1 - 22, 640, 20);
        ctx.fillStyle = rgba(P.blue1, .35); ctx.fillRect(hx0, hy1 - 2, hx1 - hx0, 2);
        // the room = a miniature of the checking room (the portal lands on it)
        ctx.save(); ctx.beginPath(); ctx.rect(ROOM[0], ROOM[1], ROOM[2], ROOM[3]); ctx.clip(); ctx.translate(ROOM[0], ROOM[1]); ctx.scale(ROOM[2] / W, ROOM[2] / W);
        drawRoom5(ctx, t, s, { mini: true }); ctx.restore();
        ctx.fillStyle = rgba('#05081c', .94 * (1 - lit)); ctx.fillRect(ROOM[0], ROOM[1], ROOM[2], ROOM[3]);
        glow(ctx, RC[0], RC[1], 300, .42 * lit, GOLD.lit);
      });
      say(ctx, t, words(s, '4.10', ['NOBODY', 'ON', 'THE', 'PAYROLL']), A.youre - .05);
      say(ctx, t, words(s, '4.10', [['THE', A.small + .12], 'ROOM', 'AT', 'THE', 'END', 'OF', 'THE', 'HALL']), A.t11 - .45);
    },
  };
}

// ================================================================ K5 · 4.11–4.21 · the checking room (P3's S.05 palette: wall #272c63, screen #11506f)
const BOX = { x0: -80, x1: 2000, y0: -40, y1: 1100, floor: 860 }, SC5 = { x: 400, y: 96, w: 1120, h: 630 }, TABLE5 = 820;
const PPL = [{ x: 590, who: 'other', h: 540 }, { x: 960, who: 'you', h: 560 }, { x: 1330, who: 'other', h: 548 }];
const CUST = { x: 2180, floor: 1040, h: 330 };
const an5 = memo((s) => { const R = s.R, g = (ph, row) => G(s, ph, R[row] - .3);
  return { a: R['4.11'], three: g('three people', '4.11'), one: g('one screen', '4.11'), screen: g('screen', '4.11'), job: g('a job', '4.11'), spends: g('spends', '4.11'), weeks: g('weeks', '4.11'), e11: s.e('4.11'),
    t12: R['4.12'], back: g('back in', '4.12'), two: g('two days', '4.12'), days: g('days', '4.12'), e12: s.e('4.12'), t13: R['4.13'], most: g('most', '4.13'), good: g('good', '4.13'), e13: s.e('4.13'),
    t14: R['4.14'], startling: g('startling', '4.14'), e14: s.e('4.14'), t15: R['4.15'], pattern: g('pattern', '4.15'), spotted: g('spotted', '4.15'), customers: g('customers', '4.15'),
    quietly: g('quietly', '4.15'), leave: g('leave', '4.15'), spring: g('spring', '4.15'), why: g('why', '4.15'), e15: s.e('4.15'),
    t16: R['4.16'], moment: g('moment', '4.16'), feel: g('feel what', '4.16'), clark: g('clark meant', '4.16'), ten: g('ten years', '4.16'), sitting: g('sitting', '4.16'), oneS: g('one screen', '4.16'), e16: s.e('4.16'),
    t17: R['4.17'], others: g('others', '4.17'), send: g('send it', '4.17'), e17: s.e('4.17'), t18: R['4.18'], remember: g('remember', '4.18'), can: g('can', '4.18'), e18: s.e('4.18'),
    t19: R['4.19'], go: g('go through', '4.19'), line: g('line by', '4.19'), number: g('number', '4.19'), deep: g('deep', '4.19'), middle: g('middle', '4.19'), looks: g('looks fine', '4.19'), isnt: g('isnt', '4.19'), e19: s.e('4.19'),
    t20: R['4.20'], fix: g('fix it', '4.20'), minute: g('minute', '4.20'), e20: s.e('4.20'), t21: R['4.21'], gone: g('gone out', '4.21'), customer: g('customer', '4.21'), found: g('found it', '4.21'), first: g('first', '4.21'), e21: s.e('4.21'), t22: R['4.22'] }; });
const SCRV = [960, 470, 1.25];   // camera on the screen (content kept above world y 650: the caption line stays free)
const K5CAM = (t, A) => camKeys(t, [[A.a - .6, 960, 540, 1.0], [A.one - .1, 960, 536, 1.01], [A.job + .2, 960, 500, 1.13], [A.t12 - .3, ...SCRV], [A.t15 + .2, 962, 468, 1.28], [A.e15, 958, 470, 1.32],
  [A.moment + .2, 960, 480, 1.18], [A.ten + .2, 960, 420, .6], [A.e16 - .2, 960, 430, .62], [A.t17 + .5, 960, 525, .96], [A.e18 - .1, 960, 540, 1.02],
  [A.line - .2, ...SCRV], [A.isnt + .3, 975, 470, 1.31], [A.e20, 970, 472, 1.3], [A.customer, 1170, 525, .88], [A.found + .2, 1250, 540, .82], [A.t22, 1160, 540, .87]]);
// ten cyan pages fan out of the screen (WOW 4.16) and go back in (4.17)
function pages5(ctx, t, A) {
  for (let i = 0; i < 10; i++) {
    const k = co(t, A.feel - .05 + i * .11, 1.0), back = qo(t, A.e16 - .15 + (9 - i) * .03, .6), u = k * (1 - back); if (u <= 0) continue;
    const a = lerp(-1.3, 1.3, i / 9), sit = so(t, A.sitting - .2, 1.2) * .08, ex = 960 + Math.sin(a) * 980 * (1 - sit), ey = 380 - Math.cos(a) * 600 * (1 - sit);
    const x = lerp(960, ex, u), y = lerp(410, ey, u) + Math.sin(t * 1.1 + i) * 6 * u, sc = lerp(.2, 1, u);
    card(ctx, x, y, 240, 300, { style: 'light', rot: a * .35 * u, scale: sc, a: clamp(u * 3), cglow: .6 * u, face: (cc, w, h) => {
      cc.fillStyle = rgba(CYAN.core, .5); cc.fillRect(w * .12, h * .12, w * .5, 5); for (let j = 0; j < 6; j++) cc.fillRect(w * .12, h * (.3 + j * .1), w * (.55 + .2 * ((i + j) % 3) / 2), 3); } });
  }
}
// what the screen shows (screen-local coords, w 1120 × h 630)
function screen5(t, A) {
  return (cc, w, h) => {
    const ph = (a, b, fn) => { const ui = co(t, a, .5), uo = qo(t, b - .45, .45); if (ui <= 0 || uo >= 1) return; cc.save(); cc.translate(0, (1 - ui) * h * .2 - uo * h * .25); cc.globalAlpha *= clamp(ui * 1.6) * (1 - uo); fn(); cc.restore(); };
    // P1 · a job your team spends weeks on: the job card + a stack of hour tiles
    const toBar = sp(t, A.back - .2, .7);
    ph(A.one - .1, A.back + .4, () => {
      card(cc, 250, 230, 300, 210, { r: 10, face: (c2, ww, hh) => { T(c2, 'JOB', ww * .1, hh * .2, { size: 24, weight: 700, col: PAPER.ink, spacing: .16 }); bars(c2, ww * .1, hh * .34, ww * .8, 5, hh * .11, { seed: 21 }); } });
      cap(cc, t, 'WEEKS OF WORK', 560, 140, A.spends - .1, Infinity, { size: 30 });
      const n = 120, grow = co(t, A.spends - .15, .9), N = Math.round(n * grow), s0 = 20, g0 = 3.6;
      for (let i = 0; i < N; i++) { const c0 = i % 15, r0 = Math.floor(i / 15), sx = 560 + c0 * (s0 + g0), sy = 470 - (r0 + 1) * (s0 + g0);
        const q = clamp(toBar * 1.7 - (i / n) * .7), bx = 330 + (i / n) * 600, by = 200, x = lerp(sx, bx, sineIO(q)), y = lerp(sy, by, sineIO(q)), ss = lerp(s0, 8, q);
        cc.fillStyle = (i * 7) % 11 ? PAPER.body : PAPER.lit; cc.globalAlpha *= 1; cc.fillRect(x, y, ss, ss); }
    });
    // P2 · weeks vs 2 days (one axis, one baseline)
    ph(A.back - .1, A.t13 - .05, () => {
      cc.fillStyle = rgba(P.cream, .45); cc.fillRect(318, 150, 2, 290);
      const b1 = so(t, A.back + .15, .55), b2 = co(t, A.two - .05, .45);
      cc.fillStyle = lin(cc, 320, 0, 960, 0, [[0, PAPER.lit], [1, PAPER.edge]]); cc.beginPath(); cc.roundRect(320, 180, 640 * b1, 52, [0, 6, 6, 0]); cc.fill();
      cc.fillStyle = lin(cc, 320, 0, 420, 0, [[0, CYAN.core], [1, CYAN.body]]); cc.beginPath(); cc.roundRect(320, 330, Math.max(.1, 85 * b2), 52, [0, 6, 6, 0]); cc.fill();
      cap(cc, t, 'WEEKS', 296, 216, A.back, Infinity, { size: 28, align: 'right' });
      cap(cc, t, '2 DAYS', 296, 366, A.two, Infinity, { size: 28, align: 'right' });
    });
    // P3 · the report: ticks (most of it is good) · one section sparkles (startling) → it opens into the chart
    const SECT = [[90, 100], [590, 100], [90, 250], [590, 250], [90, 400], [590, 400]], SW = 440, SH = 120, open = qo(t, A.t15 - .05, .6);
    ph(A.t13 - .25, A.t15 + .55, () => {
      T(cc, 'REPORT', 90, 72, { size: 22, weight: 700, col: P.cream, spacing: .2 });
      SECT.forEach(([x, y], i) => { const sx = i === 3 ? 1 : 0;
        cc.fillStyle = rgba('#0a2a40', .7); cc.fillRect(x, y, SW, SH); cc.strokeStyle = rgba(P.cream, .25); cc.lineWidth = 1.5; cc.strokeRect(x, y, SW, SH);
        cc.fillStyle = rgba(P.cream, .7); cc.fillRect(x + 20, y + 22, SW * .42, 9); bars(cc, x + 20, y + 52, SW - 110, 3, 20, { seed: 50 + i, col: rgba(P.cream, .35), h: 5 });
        if (!sx) K.tick(cc, x + SW - 42, y + 52, 40, sp(t, A.most - .05 + [0, .12, .24, 0, .36, .48][i], .35), GOLD.mark, 6);
        else { const sk = so(t, A.startling - .2, .4) * (1 - sineIO(clamp(open * 2.5))); if (sk > 0) { glow(cc, x + SW / 2, y + SH / 2, SW * .7, .45 * sk, CYAN.core); glow(cc, x + SW / 2, y + SH / 2, SW * .4, .3 * sk, GOLD.lit);
          for (let k = 0; k < 7; k++) { const px = x + 40 + ((k * 97) % (SW - 60)), py = y + 18 + ((k * 53) % (SH - 30)), tw = .5 + .5 * Math.sin(t * 6 + k * 1.7), r = (7 + (k % 3) * 4) * sk * (.5 + .5 * tw);
            cc.fillStyle = rgba(k % 2 ? GOLD.core : CYAN.core, .9 * sk); cc.beginPath(); cc.moveTo(px, py - r); cc.lineTo(px + r * .25, py - r * .25); cc.lineTo(px + r, py); cc.lineTo(px + r * .25, py + r * .25); cc.lineTo(px, py + r); cc.lineTo(px - r * .25, py + r * .25); cc.lineTo(px - r, py); cc.lineTo(px - r * .25, py - r * .25); cc.closePath(); cc.fill(); } } }
      });
    });
    // P4 · the chart grows out of the sparkling section: customers over four years, a dip every spring (ringed gold) · AND WHY
    if (open > 0) {
      const fr = [lerp(590, 40, open), lerp(250, 30, open), lerp(SW, 1040, open), lerp(SH, 540, open)], out = qo(t, A.e16 - .2, .5);
      const pa = sineIO(clamp(open * 3.5)); cc.save(); cc.globalAlpha *= 1 - out * .9; cc.fillStyle = rgba('#082638', .92 * pa); cc.fillRect(...fr); cc.strokeStyle = rgba(P.cream, .3 * pa); cc.lineWidth = 2; cc.strokeRect(...fr);
      cc.beginPath(); cc.rect(...fr); cc.clip(); cc.globalAlpha *= clamp(open * 2 - 1) * (1 - .45 * so(t, A.moment, .8));
      const X0 = 110, X1 = 1030, Y0 = 110, Y1 = 460, n = 16, xs = (i) => X0 + (i + .5) * (X1 - X0) / n;
      const v = (i) => .52 + .018 * i - (i % 4 === 1 ? .2 : 0) + .02 * Math.sin(i * 2.7), ys = (i) => Y1 - v(i) * (Y1 - Y0);
      T(cc, 'CUSTOMERS', X0, 78, { size: 20, weight: 700, col: P.cream, spacing: .2 });
      cc.fillStyle = rgba(P.cream, .35); cc.fillRect(X0, Y1 + 30, X1 - X0, 2);
      for (let yv = 1; yv < 4; yv++) { const xx = X0 + yv * (X1 - X0) / 4; cc.fillRect(xx, Y0 - 10, 1.5, Y1 + 30 - Y0 + 10); }
      for (let yv = 0; yv < 4; yv++) T(cc, 'YEAR ' + (yv + 1), X0 + (yv + .5) * (X1 - X0) / 4, Y1 + 62, { size: 16, weight: 600, col: INK.sub, align: 'center', spacing: .14 });
      const lu = sp(t, A.pattern - .1, 2.2), pts = []; for (let i = 0; i < n; i++) pts.push([xs(i), ys(i)]);
      const hd = K.pline(cc, pts, sineIO(lu), { col: P.cream, w: 3 });
      pts.forEach(([x, y], i) => { if ((i + .5) / n <= sineIO(lu) + .01) { cc.fillStyle = P.cream; cc.beginPath(); cc.arc(x, y, 5, 0, 7); cc.fill(); } });
      [1, 5, 9, 13].forEach((i, k) => { const ru = sp(t, A.quietly - .1 + k * .38, .45); if (ru <= 0) return; const e = expoOut(ru);
        cc.strokeStyle = GOLD.mark; cc.lineWidth = 4; cc.beginPath(); K.arcU(cc, xs(i), ys(i), 30 * (1.6 - .6 * e), 30 * (1.6 - .6 * e), 0, -1.6, 6.3 * e); cc.stroke();
        cap(cc, t, 'SPRING', xs(i), ys(i) + 64, A.quietly + k * .38, Infinity, { size: 16, align: 'center', gold: true }); });
      const wu = co(t, A.why - .15, .5);
      if (wu > 0) { const nx = 880, ny = 150; K.pline(cc, [[nx - 40, ny + 20], [xs(13) + 26, ys(13) - 22]], wu, { col: rgba(GOLD.lit, .8), w: 2 });
        card(cc, nx + 20, ny + (1 - wu) * 30, 190, 110, { a: clamp(wu * 2), rot: -.03, face: (c2, ww, hh) => { T(c2, 'WHY', ww * .1, hh * .3, { size: 22, weight: 700, col: PAPER.ink, spacing: .16 }); bars(c2, ww * .1, hh * .48, ww * .8, 3, hh * .16, { seed: 61 }); } }); }
      cc.restore();
    }
    // P6 · back to the report (all ticked) with a SEND arrow · later the same report while the ghost copy flies (4.21)
    const sendA = so(t, A.e16 - .05, .5) * (1 - qo(t, A.line - .9, .5)), ghostA = so(t, A.e20 + .05, .5);
    [[sendA, true], [ghostA, false]].forEach(([a, btn]) => { if (a <= 0) return; cc.save(); cc.globalAlpha *= a;
      T(cc, 'REPORT', 90, 72, { size: 22, weight: 700, col: P.cream, spacing: .2 });
      SECT.forEach(([x, y], i) => { cc.fillStyle = rgba('#0a2a40', .7); cc.fillRect(x, y, SW, SH); cc.strokeStyle = rgba(P.cream, .25); cc.lineWidth = 1.5; cc.strokeRect(x, y, SW, SH);
        cc.fillStyle = rgba(P.cream, .7); cc.fillRect(x + 20, y + 22, SW * .42, 9); bars(cc, x + 20, y + 52, SW - 110, 3, 20, { seed: 50 + i, col: rgba(P.cream, .35), h: 5 }); K.tick(cc, x + SW - 42, y + 52, 40, 1, GOLD.mark, 6); });
      if (btn) { const bu = co(t, A.others - .1, .45), pulse = .5 + .5 * Math.sin(t * 5); cc.save(); cc.globalAlpha *= clamp(bu * 2);
        cc.fillStyle = rgba(CYAN.body, .25 + .15 * pulse * bu); cc.strokeStyle = rgba(CYAN.core, .95); cc.lineWidth = 3; cc.beginPath(); cc.roundRect(820, 548 - 70 * bu, 230, 64, 32); cc.fill(); cc.stroke();
        T(cc, 'SEND', 900, 548 - 70 * bu + 41, { size: 26, weight: 700, col: CYAN.core, align: 'center', spacing: .18 });
        K.arrow(cc, 960, 548 - 70 * bu + 32, 1010, 548 - 70 * bu + 32, 1, { col: CYAN.core, w: 4, head: 12 }); cc.restore(); }
      cc.restore(); });
    // P7 · line by line: rows scroll; one number deep in the middle is ringed: looks fine · isn't → rolls to the right value
    ph(A.line - .75, A.e20 + .45, () => {
      const RH = 46, rows = 16, scroll = 6 * sineIO(sp(t, A.go, A.deep - A.go)), oy = 120 - scroll * RH, CX = [120, 420, 640, 860];
      T(cc, 'REGION', CX[0], 74, { size: 18, weight: 700, col: INK.sub, spacing: .16 }); ['Q1', 'Q2', 'Q3'].forEach((q, j) => T(cc, q, CX[j + 1] + 60, 74, { size: 18, weight: 700, col: INK.sub, spacing: .16, align: 'right' }));
      cc.fillStyle = rgba(P.cream, .3); cc.fillRect(90, 88, 940, 2);
      cc.save(); cc.beginPath(); cc.rect(80, 96, 960, 470); cc.clip(); const r = K.prng(77);
      for (let i = 0; i < rows; i++) { const y = oy + i * RH; cc.fillStyle = rgba(P.cream, i % 2 ? .04 : .08); cc.fillRect(90, y - 30, 940, RH - 4);
        cc.fillStyle = rgba(P.cream, .45); cc.fillRect(CX[0], y - 14, 120 + r() * 120, 6);
        for (let j = 0; j < 3; j++) { const val = (2 + r() * 18).toFixed(1), bad = i === 9 && j === 1;
          if (bad) { const roll = so(t, A.fix - .05, .6), wrong = sp(t, A.isnt - .1, .3) * (1 - roll), col = mixHex(mixHex(P.cream, STEEL.lit, wrong), GOLD.lit, roll), yy = y - 4;
            cc.save(); cc.beginPath(); cc.rect(CX[j + 1] - 40, yy - 34, 130, 42); cc.clip();
            T(cc, '4.7', CX[j + 1] + 60, yy - roll * 40, { size: 26, serif: true, col, align: 'right' }); T(cc, '7.4', CX[j + 1] + 60, yy + 40 - roll * 40, { size: 26, serif: true, col: GOLD.lit, align: 'right' }); cc.restore();
            const ru = sp(t, A.middle - .05, .5); if (ru > 0) { const e = expoOut(ru); cc.strokeStyle = GOLD.mark; cc.lineWidth = 4; cc.beginPath(); K.arcU(cc, CX[j + 1] + 36, yy - 12, 58 * (1.5 - .5 * e), 30 * (1.5 - .5 * e), -.05, -1.6, 6.3 * e); cc.stroke(); }
            K.strike(cc, CX[j + 1] - 6, yy - 10, CX[j + 1] + 70, wrong > 0 ? sp(t, A.isnt, .3) * (1 - roll) : 0, { w: 3, col: STEEL.lit });
            K.tick(cc, CX[j + 1] + 96, yy - 14, 30, sp(t, A.minute - .05, .4), GOLD.mark, 5);
          } else T(cc, val, CX[j + 1] + 60, y - 4, { size: 26, serif: true, col: rgba(P.cream, .85), align: 'right' }); }
      }
      cc.restore();
    });
  };
}
function drawRoom5(ctx, t, s, o = {}) {
  const A = an5(s), on = o.mini ? 1 : so(t, A.one - .3, .5) * .7 + .3, arms = [0, 2].map((i) => co(t, A.others - .05 + i * .06, .5) * (1 - so(t, A.remember - .1, .7)));
  ctx.fillStyle = lin(ctx, 0, BOX.y0, 0, BOX.floor, [[0, '#272c63'], [1, '#1b204f']]); ctx.fillRect(BOX.x0, BOX.y0, BOX.x1 - BOX.x0, BOX.floor - BOX.y0);
  ctx.fillStyle = lin(ctx, 0, BOX.floor, 0, BOX.y1, [[0, '#14193f'], [1, '#0b0f2c']]); ctx.fillRect(BOX.x0, BOX.floor, BOX.x1 - BOX.x0, BOX.y1 - BOX.floor);
  ctx.fillStyle = rgba(P.blue1, .35); ctx.fillRect(BOX.x0, BOX.floor - 2, BOX.x1 - BOX.x0, 3);
  const { x, y, w, h } = SC5, flare = env(t, A.feel - .3, A.e16, .8, .6);
  glow(ctx, x + w / 2, y + h / 2, w * .85, .3 * on + .3 * flare, CYAN.body);
  ctx.fillStyle = '#081226'; ctx.beginPath(); ctx.roundRect(x - 14, y - 14, w + 28, h + 28, 10); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, mixHex('#0b1230', '#11506f', on)], [1, mixHex('#070b22', '#08304a', on)]]); ctx.fillRect(x, y, w, h);
  if (!o.mini) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x, y); screen5(t, A)(ctx, w, h); ctx.restore(); }
  ctx.fillStyle = rgba(P.cream, .04); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * .3, y); ctx.lineTo(x, y + h * .55); ctx.fill();
  K.table(ctx, 200, 1720, TABLE5, { leg: 240 });
  K.deskLamp(ctx, t, 290, TABLE5 - 8, 150, 1, 1); glow(ctx, 380, TABLE5 - 40, 260, .3, GOLD.lit);
  PPL.forEach((p, i) => { const arm = i === 1 ? 0 : arms[i ? 1 : 0];
    K.bust(ctx, p.x, 1040, p.h, t + i * .9, { who: p.who, view: 'back', back: .6, drop: .55, look: .25, ...(arm > 0 ? { armR: [lerp(.25, 2.4, arm), lerp(.4, 2.55, arm)] } : {}) }); });
}
function K5(Tm, R) {
  return {
    id: '4.11', pre: 0,
    out: { k: 'pull', lead: .6, dur: 1.2, ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 2, win: (t, s) => { const c = K6CAM(t, an6(s)), [x, y] = toS(c, CW6[0], CW6[1]); return [x, y, CW6[2] * c.z, CW6[3] * c.z]; } },
    draw(ctx, t, s) { drawK5(ctx, t, s, true); },
  };
}
function drawK5(ctx, t, s, captions) {
  const A = an5(s), c = K5CAM(t, A);
  ground(ctx, t, { glow: [960, 500, 1200, .25], stars: 70, snow: .4 });
  cam(ctx, c.cx, c.cy, c.z, () => {
    drawRoom5(ctx, t, s);
    ctx.strokeStyle = rgba(P.cream, .28); ctx.lineWidth = 4; ctx.strokeRect(BOX.x0, BOX.y0, BOX.x1 - BOX.x0, BOX.y1 - BOX.y0);
    pages5(ctx, t, A);
    // 4.18 CAN ≈ 50 % (small, from 3.42) rises over your head
    const cu = co(t, A.remember - .15, .55) * (1 - so(t, A.t19 - .2, .5));
    if (cu > 0) card(ctx, 960, 700 - 40 * cu, 330, 118, { style: 'dark', a: clamp(cu * 2), r: 14, face: (cc, w, h) => {
      T(cc, 'CAN', w * .1, h * .66, { size: 62, serif: true, col: P.cream }); T(cc, '≈ 50 %', w * .9, h * .66, { size: 50, serif: true, col: GOLD.lit, align: 'right' }); } });
    // 4.21 the ghost report flies out to a customer, who finds the error; then it rewinds into the screen
    const fu = so(t, A.gone - .2, .9), rw = so(t, A.first + .05, .6), gu = fu * (1 - rw), ca = env(t, A.gone - .2, A.t22 + .4, .5, .5);
    if (ca > 0) { ctx.save(); ctx.globalAlpha *= ca; K.fig(ctx, CUST.x, CUST.floor, CUST.h, t, { who: 'other', dir: -1, look: .2, long: true, rim: P.halo0, armR: [lerp(.2, 1.3, sp(t, A.found - .3, .4)), lerp(.1, 1.6, sp(t, A.found - .3, .4))] }); ctx.restore(); }
    if (gu > 0) { const P0 = [SC5.x + SC5.w * .6, SC5.y + SC5.h * .5], P2 = [CUST.x - 70, CUST.floor - CUST.h * .55], P1 = [(P0[0] + P2[0]) / 2, 40];
      const at = (u) => [(1 - u) * (1 - u) * P0[0] + 2 * (1 - u) * u * P1[0] + u * u * P2[0], (1 - u) * (1 - u) * P0[1] + 2 * (1 - u) * u * P1[1] + u * u * P2[1]];
      const path = []; for (let i = 0; i <= 30; i++) path.push(at(i / 30 * gu));
      ctx.save(); ctx.setLineDash([10, 10]); ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 3; ctx.beginPath(); path.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); ctx.restore();
      const [gx, gy] = at(gu), fd = sp(t, A.found - .1, .3) * (1 - rw);
      card(ctx, gx, gy, 150, 190, { style: 'dashed', t, rot: -.1 + .1 * gu, face: (cc, w, h) => { bars(cc, w * .15, h * .2, w * .7, 6, h * .12, { seed: 71, col: rgba(P.cream, .5) }); if (fd > 0) { K.cross(cc, w * .62, h * .56, 46, fd, STEEL.lit, 5); } } });
    }
  });
  // POV: your gold hand points down the rows (4.19)
  const hu = co(t, A.go - .25, .5) * (1 - so(t, A.e19 + .1, .5));
  if (hu > 0) { const gu = so(t, A.line - .2, A.middle - A.line + .2), bob = Math.abs(Math.sin((t - A.line) * Math.PI / .36)) * 7 * sp(t, A.line - .2, .3) * (1 - sp(t, A.middle - .3, .3)),
      [tx, ty] = toS(c, SC5.x + 694, SC5.y + lerp(170, 284, gu) - bob), L = 98 * c.z / 1.25, ang = -2.25;
    K.hand(ctx, tx - Math.cos(ang) * L * 1.95, ty - Math.sin(ang) * L * 1.95 + (1 - hu) * 520, ang, L, t, { pose: 'point', a: clamp(hu * 2.5) }); }
  if (!captions) return;
  say(ctx, t, words(s, '4.11', ['THREE', 'PEOPLE', ['·', 'one screen'], ['ONE', 'one screen'], 'SCREEN']), A.job + .1);
  say(ctx, t, words(s, '4.12', [['BACK', 'back'], 'IN', ['2', 'two'], 'DAYS']), A.e12 + .2);
  say(ctx, t, words(s, '4.13', [['MOSTLY', 'most'], 'GOOD']), A.e13 + .15);
  say(ctx, t, words(s, '4.14', ['STARTLING']), A.t15 + .5);
  say(ctx, t, words(s, '4.15', ['CUSTOMERS', 'WHO', 'LEAVE', 'EVERY', 'SPRING', ['·', 'and why'], 'AND', 'WHY']), A.e15 + .35);
  say(ctx, t, words(s, '4.16', [['TEN', 'ten', GOLD.lit], ['YEARS', 'years', GOLD.lit], ['·', 'sitting'], ['ON', 'on'], 'ONE', 'SCREEN']), A.e16 + .2, { size: 34 });
  say(ctx, t, words(s, '4.17', ['THE', 'OTHERS', 'WANT', 'TO', 'SEND', 'IT', 'OUT']), A.e17 + .15);
  say(ctx, t, words(s, '4.18', [['YOU', 'you', GOLD.lit], 'REMEMBER']), A.e18 + .2);
  say(ctx, t, words(s, '4.19', ['LINE', 'BY', 'LINE']), A.number + .3);
  say(ctx, t, words(s, '4.19', [['LOOKS', 'looks'], 'FINE', ['·', 'and'], ["ISN'T", 'isnt', STEEL.lit]]), A.e19 + .2);
  say(ctx, t, words(s, '4.20', [['FIXED', 'fix'], ['IN', 'in'], ['1', 'a'], 'MINUTE']), A.e20 + .2);
  say(ctx, t, words(s, '4.21', [['A', 'a customer'], 'CUSTOMER', 'WOULD', 'HAVE', 'FOUND', 'IT']), A.e21 + .25);
}


// ================================================================ K6 · 4.22–4.28 · the city of checking rooms · the law + seal · D · three cards, a disc and a watcher
// each · the arrow into EUROPE · the middle disc sorts · a gold hand stops one card                    → portal into the stopped card
const BLD6 = [[40, 560, 250, 3], [330, 640, 220, 3], [590, 470, 300, 4], [930, 590, 260, 3], [1230, 500, 280, 4], [1550, 610, 330, 4]];   // [x, top, w, cols]
const GROUND6 = 1000, WW6 = 64, WH6 = 36;
const WINS6 = (() => { const out = [], r = K.prng(611); BLD6.forEach(([x, top, w, cols], b) => { const cw = (w - 30) / cols;
  for (let j = 0; top + 40 + j * 64 + WH6 < GROUND6 - 60; j++) for (let c = 0; c < cols; c++) out.push({ b, j, c, x: x + 15 + c * cw + (cw - WW6) / 2, y: top + 40 + j * 64, on: r() < .74, jit: r(), v: r() }); }); return out; })();
const CW6I = WINS6.findIndex((w) => w.b === 3 && w.j === 1 && w.c === 1), CW6 = [WINS6[CW6I].x, WINS6[CW6I].y, WW6, WH6];
const DOC6 = { x: 960, y: 380, w: 420, h: 540 }, SEAL6 = [110, 140, 62], STRIP6 = { y: 40, x0: 640, step: 56 }, DPOS = [640 + 56 * 11.5, 42];
const FR6 = [180, 110, 1560, 570], COLX = [520, 960, 1400], CARDY = 280, DISCY = 470, CARD6 = [320, 190], SM6 = [56, 31.5], PILE6 = [[888, 600], [1032, 600]];
const an6 = memo((s) => { const R = s.R, g = (ph, row) => G(s, ph, R[row] - .3);
  const A = { a: R['4.22'], only: g('only one', '4.22'), checking: g('checking', '4.22'), e22: s.e('4.22'),
    t23: R['4.23'], weeks: g('weeks later', '4.23'), law: g('law', '4.23'), e23: s.e('4.23'),
    t24: R['4.24'], dec: g('december', '4.24'), second: g('second', '4.24'), e24: s.e('4.24'),
    t25: R['4.25'], software: g('software', '4.25'), europe: g('europe', '4.25'), judges: g('judges', '4.25'), job: g('job applications', '4.25'), loans: g('loans', '4.25'),
    exams: g('exams', '4.25'), person: g('a person', '4.25'), e25: s.e('4.25'),
    t26: R['4.26'], american: g('american', '4.26'), e26: s.e('4.26'), t27: R['4.27'], machine: g('machine', '4.27'), e27: s.e('4.27'),
    t28: R['4.28'], step: g('step in', '4.28'), e28: s.e('4.28'), t29: R['4.29'] };
  // the sorted cards: one every .2 s out of the LOAN card into the disc and out onto two piles; the one in the air at "step in" is stopped
  const r = K.prng(627), cards = []; for (let k = 0; k < 40; k++) { const t0 = A.machine - .3 + k * .2; if (t0 > A.step - .45) break; cards.push({ t0, side: r() < .5 ? -1 : 1, jit: r() }); }
  let ks = 0; cards.forEach((c, k) => { if (Math.abs(c.t0 + .58 - A.step) < Math.abs(cards[ks].t0 + .58 - A.step)) ks = k; }); cards[ks].side = 1; cards[ks].stop = true;
  const cnt = [0, 0]; cards.forEach((c) => { if (!c.stop) { c.n = cnt[c.side > 0 ? 1 : 0]++; } else c.n = cnt[1]; });
  A.cards = cards; A.ks = ks; A.stopAt = sortPos(cards[ks], A.step, A); return A; });
// position of a sorted card at t (null = not out yet or already lying on its pile)
function sortPos(c, t, A) {
  const tt = c.stop ? Math.min(t, A.step) : t, tau = tt - c.t0; if (tau < 0) return null;
  if (tau < .34) { const e = (tau / .34) ** 2; return { x: 960, y: lerp(CARDY + 88, DISCY, e), sc: lerp(1, .4, e), rot: 0 }; }
  if (tau < .94 || c.stop) { const u = Math.min(1, (tau - .34) / .6), e = sineIO(u), [px, py] = PILE6[c.side > 0 ? 1 : 0], P0 = [960, DISCY], P1 = [960 + c.side * 200, DISCY - 130], P2 = [px, py - c.n * 4.5];
    return { x: (1 - e) ** 2 * P0[0] + 2 * (1 - e) * e * P1[0] + e * e * P2[0], y: (1 - e) ** 2 * P0[1] + 2 * (1 - e) * e * P1[1] + e * e * P2[1], sc: lerp(.4, 1, Math.min(1, u * 2.2)), rot: c.side * (1 - e) * .5 }; }
  return null;
}
const K6CAM = (t, A) => camKeys(t, [[A.a - .6, 1010, 655, 1.18], [A.only + .2, 975, 612, 1.0], [A.e22 + .1, 960, 592, .94], [A.weeks + .7, 960, 470, .95], [A.e23, 965, 456, .97],
  [A.dec + .45, 1040, 362, 1.0], [A.second + .5, 1030, 376, .99], [A.software + .3, 960, 440, .95], [A.e25 - .2, 960, 446, .96], [A.american + .45, 870, 440, .92], [A.e26, 885, 442, .93],
  [A.machine + .35, 962, 468, 1.5], [A.step - .25, 975, 478, 1.56], [A.t29 + .3, A.stopAt.x, A.stopAt.y, 2.5]]);
function win6(ctx, w, k) {
  const { x, y } = w; ctx.fillStyle = '#0a1036'; ctx.fillRect(x, y, WW6, WH6);
  ctx.fillStyle = rgba(P.blue0, .1); ctx.beginPath(); ctx.moveTo(x, y + WH6 * .6); ctx.lineTo(x + WW6 * .5, y); ctx.lineTo(x + WW6 * .7, y); ctx.lineTo(x, y + WH6); ctx.fill();
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha *= clamp(k); ctx.beginPath(); ctx.rect(x, y, WW6, WH6); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + WH6, [[0, '#7a5a34'], [1, '#2c2030']]); ctx.fillRect(x, y, WW6, WH6);
  const sx = x + 30 + w.v * 8, hx = x + 16 + w.jit * 10;
  ctx.fillStyle = lin(ctx, 0, y + 6, 0, y + 20, [[0, CYAN.core], [1, CYAN.body]]); ctx.fillRect(sx, y + 6, 22, 13);
  ctx.fillStyle = '#0b0f2a'; ctx.beginPath(); ctx.arc(hx, y + 22, 4.6, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(hx, y + WH6 + 1, 10, 8.5, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(hx, y + 22, 4.6, -2.7, -.8); ctx.stroke();
  ctx.restore(); glow(ctx, x + WW6 / 2, y + WH6 / 2, 66, .2 * k, GOLD.lit);
}
function city6(ctx, t, s, A, drop) {
  if (drop > 900) return; ctx.save(); ctx.translate(0, drop);
  BLD6.forEach(([x, top, w]) => { ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(x + 12, top + 12, w, GROUND6 - top);
    ctx.fillStyle = lin(ctx, 0, top, 0, GROUND6, [[0, P.ind2], [1, P.night1]]); ctx.fillRect(x, top, w, GROUND6 - top);
    ctx.fillStyle = rgba(P.blue0, .5); ctx.fillRect(x, top, w, 3); ctx.fillStyle = rgba(P.blue1, .4); ctx.fillRect(x + w - 3, top, 3, GROUND6 - top); });
  WINS6.forEach((w, i) => { if (i === CW6I) return; const d = Math.hypot(w.x - CW6[0], w.y - CW6[1]); win6(ctx, w, w.on ? so(t, A.a - .1 + d * .0015 + w.jit * .3, .5) : 0); });
  // your checking room, small: the room the camera pulled out of
  ctx.save(); ctx.beginPath(); ctx.rect(...CW6); ctx.clip(); ctx.translate(CW6[0], CW6[1]); ctx.scale(WW6 / W, WW6 / W);
  ctx.translate(W / 2, H / 2); ctx.scale(.87, .87); ctx.translate(-1160, -540); drawRoom5(ctx, t, s, { mini: true }); ctx.restore();
  glow(ctx, CW6[0] + WW6 / 2, CW6[1] + WH6 / 2, 96, .32, GOLD.lit);
  ctx.fillStyle = '#060a22'; ctx.fillRect(-W, GROUND6, 3 * W, 500); ctx.fillStyle = rgba(P.blue1, .3); ctx.fillRect(-W, GROUND6, 3 * W, 2);
  ctx.restore();
}
const FACE6 = [
  { lines: ['JOB', 'APPLICATION'], key: 'job', icon: (cc, w, h, u) => K.ic(cc, 'doc', w * .2, h * .46, 84 * (.6 + .4 * expoOut(u)), { a: clamp(u * 2) }) },
  { lines: ['LOAN'], key: 'loans', icon: (cc, w, h, u) => K.coins(cc, w * .2, h * .74, 5 * clamp(u * 1.4), 30) },
  { lines: ['EXAM'], key: 'exams', icon: (cc, w, h, u) => { bars(cc, w * .08, h * .26, w * .24, 4, h * .13, { seed: 93, u }); K.pen(cc, w * .1, h * .7, 2.3, 76 * clamp(u * 1.5)); } },
];
function cardFace6(i, u) { return (cc, w, h) => { const F = FACE6[i]; if (u > 0) { F.icon(cc, w, h, u);
  F.lines.forEach((ln, j) => T(cc, ln, w * .4, h * (F.lines.length > 1 ? .34 : .44) + j * 28, { size: 21, weight: 700, col: PAPER.ink, spacing: .12, a: clamp(u * 2 - j * .3) }));
  bars(cc, w * .4, h * (F.lines.length > 1 ? .58 : .6), w * .5, 3, 17, { seed: 40 + i, u: clamp(u * 1.5 - .3) }); } }; }
function K6(Tm, R) {
  return {
    id: '4.22', pre: 0,
    out: { k: 'portal', lead: .45, dur: 1.0, radius: 3, win: (t, s) => { const A = an6(s), c = K6CAM(t, A), p = A.stopAt, [x, y] = toS(c, p.x - SM6[0] / 2, p.y - SM6[1] / 2); return [x, y, SM6[0] * c.z, SM6[1] * c.z]; } },
    draw(ctx, t, s) {
      const A = an6(s), c = K6CAM(t, A), drop = 760 * qo(t, A.t25 - .3, 1.7);
      ground(ctx, t, { glow: [960, 520, 1300, .3], stars: 80, snow: .5 });
      cam(ctx, c.cx, c.cy, c.z, () => {
        // ---- 4.23 the law rises from behind the city like a moon · 4.25 it folds into one card, which deals into three
        const rise = so(t, A.weeks - .45, 1.6), shrink = qo(t, A.t25 - .15, .9), split = co(t, A.software - .1, .85);
        if (rise > 0) {
          const dy = lerp(1300, DOC6.y, rise), y = lerp(dy, CARDY, shrink), w = lerp(DOC6.w, CARD6[0], shrink), h = lerp(DOC6.h, CARD6[1], shrink), dim = (i) => i === 1 ? 1 : .55 + .45 * (1 - so(t, A.machine - .2, .6));
          for (let i = split > 0 ? 0 : 1; i < (split > 0 ? 3 : 2); i++) {
            const x = lerp(960, COLX[i], split), fu = sp(t, A[FACE6[i].key] - .12, .45);
            card(ctx, x, y, w, h, { thick: lerp(3, 1, shrink), glow: .45 * (1 - shrink) + .15, a: dim(i), face: (cc, ww, hh) => {
              if (shrink < 1) { cc.save(); cc.globalAlpha *= 1 - shrink; T(cc, 'EU A.I. ACT', ww / 2, 70, { size: 38, serif: true, col: PAPER.ink, align: 'center' }); cc.fillStyle = rgba(GOLD.shade, .8); cc.fillRect(ww * .3, 88, ww * .4, 3);
                bars(cc, ww * .12, 124, ww * .76, 12, 27, { seed: 81 }); cc.restore(); }
              if (shrink > 0) { cc.save(); cc.globalAlpha *= shrink; cardFace6(i, fu)(cc, ww, hh); cc.restore(); } } });
          }
          // the seal: stamped on "law" (hard accent), on "December" it flies up into the D of the strip
          const su = sp(t, A.law - .12, .45), fu = qo(t, A.dec - .3, .75);
          if (su > 0) { const x0 = DOC6.x + SEAL6[0], y0 = dy + SEAL6[1], sx = lerp(x0, DPOS[0], fu), sy = lerp(y0, DPOS[1], fu) - Math.sin(Math.PI * fu) * 130, sa = 1 - sp(t, A.dec + .45, .3);
            const rg = sp(t, A.law, .55); if (rg > 0 && rg < 1) { ctx.strokeStyle = rgba(GOLD.lit, .7 * (1 - rg)); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x0, y0, SEAL6[2] * (1 + 1.3 * expoOut(rg)), 0, 7); ctx.stroke(); }
            if (sa > 0) K.seal(ctx, sx, sy, lerp(SEAL6[2], 20, fu), su, { glyph: '§', a: sa }); }
        }
        city6(ctx, t, s, A, drop);
        // ---- 4.24 the month strip: the seal lands in D, D lights · 2 DEC
        const stA = so(t, A.t24 - .55, .5) * (1 - so(t, A.machine - .3, .5));
        if (stA > 0) { K.monthStrip(ctx, t, { y: STRIP6.y, x0: STRIP6.x0, step: STRIP6.step, a: stA }); const dk = sp(t, A.dec + .4, .3) * stA;
          if (dk > 0) { ctx.fillStyle = rgba(GOLD.mark, .9 * dk); ctx.fillRect(DPOS[0] - STRIP6.step * .38, STRIP6.y + 20, STRIP6.step * .76, 4); T(ctx, 'D', DPOS[0], STRIP6.y + 8, { size: 22, weight: 600, col: GOLD.core, align: 'center', a: dk }); glow(ctx, DPOS[0], STRIP6.y, 80, .35 * dk, GOLD.lit); }
          ser(ctx, t, '2 DEC', DPOS[0], STRIP6.y + 96, 46, A.second - .05, A.t25 + 1.2, { align: 'center', col: GOLD.lit }); }
        // ---- 4.25 EUROPE: the frame draws, a disc rises under each card and scans it, a watcher at each disc (gold rim, gold sightline)
        const fu = so(t, A.europe - .1, 1.1);
        if (fu > 0) { const [x, y, w, h] = FR6; K.pline(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], fu, { col: rgba(P.cream, .5), w: 2.5, dash: [14, 10] });
          cap(ctx, t, 'EUROPE', x + 26, y + 42, A.europe + .05, Infinity, { size: 22, col: rgba(P.cream, .8) }); }
        const sortK = env(t, A.machine - .3, A.t29 + 2, .5, .4);
        COLX.forEach((x, i) => {
          const da = co(t, A.judges - .15 + i * .12, .55), foc = i === 1 ? 1 : .5 + .5 * (1 - so(t, A.machine - .2, .6)); if (da <= 0) return;
          ctx.save(); ctx.globalAlpha *= foc;
          const dyy = lerp(FR6[1] + FR6[3] - 30, DISCY, expoOut(da)), sc = (.6 + .4 * Math.sin(t * 2.6 + i * 2)) * clamp(da * 2) * (1 - (i === 1 ? sortK : 0));
          if (sc > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, dyy, 0, CARDY + 95, [[0, rgba(CYAN.body, .22 * sc)], [1, rgba(CYAN.body, .04 * sc)]]);
            ctx.beginPath(); ctx.moveTo(x - 22, dyy - 20); ctx.lineTo(x + 22, dyy - 20); ctx.lineTo(x + CARD6[0] * .42, CARDY + 95); ctx.lineTo(x - CARD6[0] * .42, CARDY + 95); ctx.closePath(); ctx.fill(); ctx.restore(); }
          K.machine(ctx, x, dyy, 34 * (.5 + .5 * expoOut(da)) * (1 + (i === 1 ? .08 * sortK * Math.abs(Math.sin(t * 15.7)) : 0)), t, { pupil: false, think: .4 + (i === 1 ? .6 * sortK : 0), a: clamp(da * 2) });
          const wu = so(t, A.europe + .2 + i * .15, .8), rk = so(t, A.person - .1 + i * .15, .5), wx = x + 140, fy = FR6[1] + FR6[3];
          if (wu > 0) { ctx.save(); ctx.globalAlpha *= wu * (.5 + .5 * rk); K.fig(ctx, wx, fy, 175, t + i * .7, { who: 'other', dir: -1, look: .1, back: .55, light: -1, rim: mixHex(P.blue1, GOLD.lit, rk), long: i === 1 }); ctx.restore();
            K.pline(ctx, [[wx - 8, fy - 175 * .9], [x + 26, dyy - 6]], sp(t, A.person + i * .15, .45), { col: rgba(GOLD.lit, .8), w: 2.5, dash: [7, 7] }); }
          ctx.restore();
        });
        // ---- 4.26 the arrow from the left edge into the frame, three small company blocks ride it (no flags)
        const au = co(t, A.american - .2, .9) * (1 - so(t, A.machine - .4, .5));
        if (au > 0) { const ax0 = -330, ax1 = FR6[0] + 150, ay = 430, hx = lerp(ax0, ax1, co(t, A.american - .2, .9));
          K.arrow(ctx, ax0, ay, ax1, ay, co(t, A.american - .2, .9), { col: rgba(CYAN.core, au), w: 5, head: 22, glow: 12 });
          for (let k = 0; k < 3; k++) { const bx = hx - 70 - k * 78; if (bx < ax0 + 30) continue; K.ic(ctx, 'building', bx, ay - 46, 42, { ink: CYAN.core, a: au * clamp((bx - ax0 - 30) / 60) }); } }
        // ---- 4.27 the middle disc sorts small cards onto two piles · 4.28 a gold hand stops one in mid air
        if (sortK > 0) {
          const land = [[], []]; A.cards.forEach((cd) => { if (!cd.stop && t - cd.t0 >= .94) land[cd.side > 0 ? 1 : 0].push(cd); });
          const pf = so(t, A.step - .55, .7); land.forEach((L, j) => L.forEach((cd) => card(ctx, PILE6[j][0] + (cd.jit - .5) * 6, PILE6[j][1] - cd.n * 4.5 + 60 * pf, SM6[0], SM6[1], { r: 3, rot: (cd.jit - .5) * .12, a: sortK * (1 - pf), face: (cc, w, h) => bars(cc, w * .15, h * .3, w * .7, 3, h * .2, { seed: 5, h: 2 }) })));
          A.cards.forEach((cd) => { const p = sortPos(cd, t, A); if (!p) return; const hold = cd.stop ? sp(t, A.step, .5) : 0, wob = cd.stop ? K.spring(t, A.step, 1, 2.2, 6) - 1 : 0;
            card(ctx, p.x, p.y + (cd.stop && t > A.step ? Math.sin((t - A.step) * 2.1) * 2 + wob * 6 : 0), SM6[0], SM6[1], { r: 3, rot: p.rot * (1 - hold), scale: p.sc, a: sortK * (cd.stop ? 1 : 1), glow: cd.stop ? .5 * hold : 0,
              face: (cc, w, h) => bars(cc, w * .15, h * .3, w * .7, 3, h * .2, { seed: 5, h: 2 }) }); });
          const hu = co(t, A.step - .42, .38) * (1 - so(t, A.e28 + .05, .5)), p = A.stopAt;
          if (hu > 0) K.hand(ctx, lerp(1270, p.x + 40, hu), lerp(800, p.y + 46, hu), -2.3, 62, t, { pose: 'open', a: clamp(hu * 2.5) });
        }
      });
      say(ctx, t, words(s, '4.22', [['NOT', 'wont'], 'THE', 'ONLY', 'ONE', 'CHECKING']), A.weeks + .3);
      say(ctx, t, words(s, '4.23', ['CHECKING', 'BECOMES', 'THE', 'LAW', 'IN', 'EUROPE']), A.e23 + .35);
      say(ctx, t, words(s, '4.25', ['SOLD', 'IN', 'EUROPE']), A.judges + .2);
      say(ctx, t, words(s, '4.25', [['A', 'a person'], 'PERSON', 'WATCHING']), A.e25 + .35);
      say(ctx, t, words(s, '4.26', ['AMERICAN', 'COMPANIES', 'INCLUDED']), A.e26 + .3);
      say(ctx, t, words(s, '4.27', ['THE', 'MACHINE', 'STILL', ['SORTS', 'sorting']]), A.e27 + .3);
      say(ctx, t, words(s, '4.28', [['A', 'a person'], 'PERSON', ['CAN', 'has'], 'STEP', 'IN']), A.t29 - .2);
    },
  };
}

// ================================================================ K8 · 4.29–4.32 · three cards hang turning in the dark over three people: A JOB · A HOME · A PLACE AT A SCHOOL
const HANG = [{ x: 560, ic: 'badge', lab: 'A JOB' }, { x: 960, ic: 'house', lab: 'A HOME' }, { x: 1360, ic: 'school', lab: 'A PLACE AT A SCHOOL' }];
const HC = [256, 144], HY = 300, PFOOT = 900, PHT = 262;
const an8 = memo((s) => { const R = s.R, g = (ph, row) => G(s, ph, R[row] - .3);
  return { a: R['4.29'], waited: g('waited', '4.29'), riding: g('riding', '4.29'), whats: g('whats', '4.29'), e29: s.e('4.29'), rev: [g('job', '4.30'), g('home', '4.31'), g('place', '4.32')], e32: s.e('4.32'), t33: R['4.33'] }; });
const K8CAM = (t, A) => camKeys(t, [[A.a - .8, 960, 455, 1.07], [A.waited + .3, 960, 470, 1.02], [A.e29, 965, 480, 1.0], [A.rev[2] + .5, 1010, 470, 1.03], [A.t33 + .5, 1060, 460, 1.06]]);
const hangA = (t, A, i) => { const back = Math.PI + .5 * Math.sin(t * .55 + i * 2.1), u = qo(t, A.rev[i] - .2, .65); return lerp(back, 2 * Math.PI + .1 * Math.sin(t * .55 + i * 2.1), u); };
function K8(Tm, R) {
  return {
    id: '4.29', pre: -.35,
    out: { k: 'portal', lead: .45, dur: 1.0, radius: 4, win: (t, s) => { const A = an8(s), c = K8CAM(t, A), [x, y] = toS(c, HANG[2].x - HC[0] / 2, HY - HC[1] / 2); return [x, y, HC[0] * c.z, HC[1] * c.z]; } },
    draw(ctx, t, s) {
      const A = an8(s), c = K8CAM(t, A);
      ground(ctx, t, { glow: [960, 330, 900, .2], stars: 50, snow: .45 });
      cam(ctx, c.cx, c.cy, c.z, () => {
        ctx.fillStyle = lin(ctx, 0, PFOOT - 40, 0, PFOOT + 200, [[0, rgba(P.night0, 0)], [1, rgba(P.night0, .6)]]); ctx.fillRect(-400, PFOOT - 40, W + 800, 400);
        HANG.forEach((hg, i) => {
          const th = hangA(t, A, i), sx = Math.cos(th), front = sx > 0, ru = so(t, A.rev[i] - .05, .6), yy = HY + Math.sin(t * .8 + i) * 4;
          ctx.strokeStyle = rgba(P.cream, .3); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(hg.x, -140); ctx.lineTo(hg.x, yy - HC[1] / 2); ctx.stroke();
          glow(ctx, hg.x, yy, 300, .1 + .3 * ru, front ? GOLD.lit : CYAN.body);
          ctx.save(); ctx.translate(hg.x, yy); ctx.scale(Math.max(.03, Math.abs(sx)), 1);
          card(ctx, 0, 0, HC[0], HC[1], { style: front ? 'paper' : 'dark', r: 8, thick: 1, face: (cc, w, h) => {
            if (front) K.ic(cc, hg.ic, w / 2, h * .5, 92, { gold: GOLD.base });
            else { cc.strokeStyle = rgba(P.cream, .25); cc.lineWidth = 2; cc.strokeRect(10, 10, w - 20, h - 20); K.machine(cc, w / 2, h / 2, 13, t, { pupil: false, a: .8 }); } } });
          ctx.fillStyle = rgba(P.night0, .5 * (1 - Math.abs(sx))); ctx.fillRect(-HC[0] / 2, -HC[1] / 2, HC[0], HC[1]); ctx.restore();
          cap(ctx, t, hg.lab, hg.x, HY + HC[1] / 2 + 54, A.rev[i] + .05, Infinity, { size: 24, align: 'center', gold: true });
          K.fig(ctx, hg.x + (i - 1) * 14, PFOOT, PHT, t + i * 1.3, { who: i === 1 ? 'you' : 'other', view: 'back', back: .55, look: .55, rim: mixHex(P.blue1, GOLD.lit, ru), long: i === 2 });
        });
      });
      say(ctx, t, words(s, '4.29', [["WHAT'S", 'whats'], 'RIDING', 'ON', 'IT']), A.rev[0] - .1, { y: 560 });
    },
  };
}

// ================================================================ K9 · 4.33–4.34 · Clark backlit by the disc (as H.02), name card, tag SLEEP · the disc builds, a gold hand
// rests on its rim                                                                                       → iris out of the disc
const DISC9 = { x: 1250, y: 430, r: 150 };
const an9 = memo((s) => { const R = s.R, g = (ph, row) => G(s, ph, R[row] - .3);
  return { a: R['4.33'], sleep: g('sleep', '4.33'), e33: s.e('4.33'), t34: R['4.34'], builds: g('builds', '4.34'), machines: g('machines', '4.34'), people: g('people', '4.34'), control: g('control', '4.34'), e34: s.e('4.34'), t35: R['4.35'] }; });
const K9CAM = (t, A) => camKeys(t, [[A.a - .7, 1000, 545, 1.03], [A.t34, 990, 540, 1.0], [A.people, 1060, 530, 1.06], [A.t35 + .3, 1110, 520, 1.1]]);
function K9(Tm, R) {
  return {
    id: '4.33', pre: .2,
    out: { k: 'iris', lead: .5, dur: 1.0, flare: [CYAN.core, CYAN.body], rim: false, c: (t, s) => { const A = an9(s), c = K9CAM(t, A), [x, y] = toS(c, DISC9.x, DISC9.y); return [x, y, DISC9.r * c.z * .95]; } },
    draw(ctx, t, s) {
      const A = an9(s), c = K9CAM(t, A), [gx, gy] = toS(c, DISC9.x, DISC9.y), bu = so(t, A.builds - .25, 1.0) * (1 - so(t, A.people - .4, .9)), hu = co(t, A.people - .3, .8);
      K.night(ctx, t, { glow: [gx, gy, 1050, .55], snow: .6, seed: 12 });
      cam(ctx, c.cx, c.cy, c.z, () => {
        K.rings(ctx, DISC9.x, DISC9.y, DISC9.r * 1.25, DISC9.r * 4.2, 7, t, { col: CYAN.body, a: .55, speed: .05 });
        for (let k = 0; k < 6; k++) { const u = co(t, A.builds - .2 + k * .11, .55); if (u <= 0) continue; const a0 = k / 6 * Math.PI * 2 - Math.PI / 2;
          ctx.strokeStyle = rgba(CYAN.core, .85); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(DISC9.x, DISC9.y, DISC9.r * 1.1, a0 - (1 - u) * .9, a0 + (Math.PI / 3 - .1) * u - (1 - u) * .9); ctx.stroke(); }
        K.machine(ctx, DISC9.x, DISC9.y, DISC9.r * (1 + .04 * so(t, A.builds, 1)), t, { pupil: false, think: .3 + .5 * env(t, A.builds - .2, A.control, .4, .6) });
        K.other(ctx, DISC9.x + 6, 838, 390, t, { pose: 'stand', back: .75, rim: CYAN.body, long: true, light: -1, armR: [lerp(.18, 2.35, bu), lerp(.12, 2.55, bu)] });
        if (hu > 0) { const tip = [DISC9.x - DISC9.r * .8, DISC9.y + DISC9.r * .62], ang = -.72, L = 120, wx = tip[0] - Math.cos(ang) * L * .9, wy = tip[1] - Math.sin(ang) * L * .9;
          K.hand(ctx, lerp(560, wx, hu), lerp(1120, wy, hu), ang, L, t, { pose: 'open', a: clamp(hu * 2) }); glow(ctx, tip[0], tip[1], 120, .35 * hu, GOLD.lit); }
      });
      const nu = so(t, A.a - .3, .6) * (1 - so(t, A.machines + .4, .5));
      if (nu > 0) { ctx.fillStyle = rgba(P.halo0, nu); ctx.fillRect(168, 452 - 80, 5, 147 * expoOut(nu)); }
      ser(ctx, t, 'Jack Clark', 196, 452, 98, A.a - .3, A.machines + .9);
      cap(ctx, t, 'CO-FOUNDER, ANTHROPIC', 200, 510, A.a - .05, A.machines + .9, { size: 26, col: INK.sub });
      const tg = so(t, A.sleep - .25, .5) * (1 - so(t, A.machines + .3, .5)); K.hangTag(ctx, 340, 536, 56 + 30 * (1 - tg), K.swing(t, A.sleep - .1, .22, 1.4, 1.4), 'SLEEP', { a: tg });
      say(ctx, t, words(s, '4.33', ['THE', 'MAN', 'WHO', 'TOLD', ['YOU', 'you', GOLD.lit], 'TO', 'SLEEP']), A.t34 + .1);
      say(ctx, t, words(s, '4.34', ['BUILDS', 'THE', 'MACHINES']), A.people - .2);
      say(ctx, t, words(s, '4.34', ['WANTS', ['PEOPLE', 'people', GOLD.lit], 'IN', 'CONTROL']), A.t35 - .5);
    },
  };
}

// ================================================================ K10 · 4.35–4.39 · Marcus at a lectern · bottle and disc under one seal · the bulb wire, the WON'T end · the
// wire straightens into a long timeline, two pins · both lines drop to one small person                 → iris out of you
const LEC = { x: 1300, top: 640, floor: 830 }, INS = { x: 560, y: 540, r: 130 }, WIRE = { x0: 260, x1: 1500, y: 150 }, YX = (yr) => 360 + (yr - 2026) * 340, PINS = [[YX(2027), 'CLARK'], [2950, 'MARCUS']], YOU10 = { x: 1820, h: 210 };
const an10 = memo((s) => { const R = s.R, g = (ph, row) => G(s, ph, R[row] - .3);
  return { a: R['4.35'], loudest: g('loudest', '4.35'), gary: g('gary', '4.35'), professor: g('professor', '4.35'), e35: s.e('4.35'),
    t36: R['4.36'], watchdog: g('watchdog', '4.36'), like: g('like the', '4.36'), medicines: g('medicines', '4.36'), e36: s.e('4.36'),
    t37: R['4.37'], betting: g('betting', '4.37'), e37: s.e('4.37'), t38: R['4.38'], builder: g('builder', '4.38'), skeptic: g('skeptic', '4.38'), disagree: g('disagree', '4.38'), speed: g('speed', '4.38'), e38: s.e('4.38'),
    t39: R['4.39'], agree: g('agree', '4.39'), who: g('who should', '4.39'), charge: g('charge', '4.39'), e39: s.e('4.39'), t40: R['4.40'] }; });
const K10CAM = (t, A) => camKeys(t, [[A.a - .5, 1190, 545, 1.1], [A.gary + .3, 1110, 540, 1.04], [A.e35, 1080, 545, 1.0], [A.watchdog + .25, 660, 480, 1.15], [A.e36 - .1, 630, 482, 1.18],
  [A.t37 + .55, 960, 420, .86], [A.e37, 985, 418, .86], [A.speed - .1, 1790, 380, .62], [A.e38 + .1, 1815, 392, .63], [A.agree + .4, 1820, 470, .68], [A.t40 + .3, 1820, 480, .7]]);
function K10(Tm, R) {
  return {
    id: '4.35', pre: .15,
    out: { k: 'iris', lead: .5, dur: 1.0, c: (t, s) => { const A = an10(s), c = K10CAM(t, A), [x, y] = toS(c, YOU10.x, LEC.floor - YOU10.h * .55); return [x, y, 40 * c.z]; } },
    draw(ctx, t, s) {
      const A = an10(s), c = K10CAM(t, A), stage = 1 - .7 * so(t, A.t38 - .2, .9), straight = qo(t, A.t38 - .1, 1.0), tl = co(t, A.t38 + .3, 1.6);
      ground(ctx, t, { glow: [1250, 380, 1000, .22], stars: 40, snow: .35 });
      cam(ctx, c.cx, c.cy, c.z, () => {
        // ---- the lecture hall: back wall, lectern, the skeptic in a warm spot, rows of heads in front
        ctx.save(); ctx.globalAlpha *= stage;
        ctx.fillStyle = lin(ctx, 0, 200, 0, LEC.floor, [[0, rgba('#141a46', 0)], [1, '#121842']]); ctx.fillRect(-600, 200, 3600, LEC.floor - 200);
        ctx.fillStyle = '#0a0f2e'; ctx.fillRect(-600, LEC.floor, 3600, 600); ctx.fillStyle = rgba(P.blue1, .3); ctx.fillRect(-600, LEC.floor, 3600, 2);
        K.lightCone(ctx, LEC.x, LEC.floor, 250, .8);
        K.other(ctx, LEC.x + 18, LEC.floor, 380, t, { pose: 'stand', dir: -1, back: .45, light: 1, rim: P.halo0, look: .05 });
        ctx.fillStyle = lin(ctx, 0, LEC.top, 0, LEC.floor, [[0, '#1d2658'], [1, '#0e1440']]); ctx.beginPath(); ctx.moveTo(LEC.x - 92, LEC.top); ctx.lineTo(LEC.x + 92, LEC.top); ctx.lineTo(LEC.x + 70, LEC.floor); ctx.lineTo(LEC.x - 70, LEC.floor); ctx.closePath(); ctx.fill();
        ctx.fillStyle = rgba(P.halo0, .5); ctx.fillRect(LEC.x - 92, LEC.top, 184, 3);
        for (let rr = 0; rr < 3; rr++) for (let k = 0; k < 16; k++) { const hx = 160 + k * 120 + (rr % 2) * 60, hy = 930 + rr * 70;
          ctx.fillStyle = '#070b24'; ctx.beginPath(); ctx.arc(hx, hy - 34, 22, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(hx, hy + 10, 46, 34, 0, Math.PI, 0); ctx.fill();
          ctx.strokeStyle = rgba(P.halo0, .18); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(hx, hy - 34, 22, -2.6, -.6); ctx.stroke(); }
        // ---- 4.36 the inspection seal lands over the bottle; the disc slides in under the same seal
        const lu = co(t, A.watchdog - .3, .75), mu = qo(t, A.like - .1, .8);
        if (lu > 0) { const bx = INS.x - 70 * mu, dx = lerp(1050, INS.x + 78, mu), rr = INS.r * (1 + .3 * mu), ry = lerp(160, INS.y - 10, lu);
          ctx.fillStyle = '#141c48'; ctx.fillRect(INS.x - 220, INS.y + 70, 440, 16); ctx.fillStyle = rgba(P.blue1, .5); ctx.fillRect(INS.x - 220, INS.y + 70, 440, 2);
          K.bottle(ctx, bx, INS.y + 6, 120, { a: clamp(lu * 2) });
          if (mu > 0) K.machine(ctx, dx, INS.y + 22, 44, t, { pupil: false, a: clamp(mu * 3) });
          glow(ctx, INS.x, ry, rr * 1.4, .25 * lu, GOLD.lit); ctx.strokeStyle = rgba(GOLD.lit, .95 * clamp(lu * 2)); ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(INS.x, ry, rr, 0, 7); ctx.stroke();
          ctx.strokeStyle = rgba(GOLD.core, .5 * clamp(lu * 2)); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(INS.x, ry, rr - 16, 0, 7); ctx.stroke();
          for (let k = 0; k < 24; k++) { const q = k / 24 * Math.PI * 2 + t * .2; ctx.fillStyle = rgba(GOLD.core, .7 * clamp(lu * 2)); ctx.fillRect(INS.x + Math.cos(q) * (rr + 12) - 2, ry + Math.sin(q) * (rr + 12) - 2, 4, 4); } }
        ctx.restore();
        // ---- 4.37 the bulb wire (the bet), the WON'T end over the skeptic · 4.38 it straightens into a long timeline: two pins
        const wa = so(t, A.t37 - .3, .6), un = co(t, A.t37 - .3, 1.0);
        if (wa > 0) { K.bulbWire(ctx, t, { x0: WIRE.x0, x1: WIRE.x1, y: WIRE.y, sag: 60 * (1 - straight), unroll: un, a: wa * (1 - straight), lit: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] });
          const wn = co(t, A.betting - .2, .6) * (1 - straight);
          if (wn > 0) { K.pline(ctx, [[WIRE.x1 + 30, WIRE.y + 30], [WIRE.x1 + 120, WIRE.y + 30], [WIRE.x1 + 165, WIRE.y + 80], [WIRE.x1 + 175, WIRE.y + 160]], wn, { col: STEEL.lit, w: 5 });
            if (wn > .9) K.arrow(ctx, WIRE.x1 + 175, WIRE.y + 150, WIRE.x1 + 176, WIRE.y + 172, 1, { col: STEEL.lit, w: 5, head: 18 });
            cap(ctx, t, "WON'T", WIRE.x1 + 30, WIRE.y + 12, A.betting - .1, A.t38 + .2, { size: 24, col: STEEL.lit }); }
          if (straight > 0) { ctx.fillStyle = rgba(P.cream, .55 * straight); ctx.fillRect(WIRE.x0, WIRE.y - 1, (YX(2034) + 120 - WIRE.x0) * tl, 3);
            for (let yr = 2026; yr <= 2034; yr++) { const x = YX(yr), k = clamp((x - WIRE.x0) / ((YX(2034) + 120 - WIRE.x0) * tl + 1e-3) < 1 ? 1 : 0) * straight; if (k <= 0) continue;
              ctx.fillStyle = rgba(P.cream, .5 * k); ctx.fillRect(x - 1, WIRE.y - 12, 2, 24); T(ctx, String(yr), x, WIRE.y + 52, { size: 26, serif: true, col: yr === 2027 ? GOLD.lit : INK.sub, align: 'center', a: k }); }
            PINS.forEach(([x, nm], i) => { const pu = sp(t, (i ? A.skeptic : A.builder) - .1, .5); K.pin(ctx, x, WIRE.y - 6, pu, { s: 1.6 }); cap(ctx, t, nm, x, WIRE.y - 54, (i ? A.skeptic : A.builder) + .05, Infinity, { size: 26, align: 'center', gold: true }); });
            // ---- 4.39 both pins drop a line to one small person: you
            const ya = so(t, A.t38 + .2, .8), lk = so(t, A.agree - .1, .6);
            if (ya > 0) { glow(ctx, YOU10.x, LEC.floor - YOU10.h * .5, 260, .1 + .35 * lk, GOLD.lit); ctx.save(); ctx.globalAlpha *= ya; K.you(ctx, YOU10.x, LEC.floor, YOU10.h, t, { look: .45 }); ctx.restore();
              ctx.fillStyle = rgba(P.blue1, .35 * ya); ctx.fillRect(YOU10.x - 200, LEC.floor, 400, 2); }
            PINS.forEach(([x], i) => K.pline(ctx, [[x, WIRE.y + 14], [YOU10.x + (i ? 18 : -18), LEC.floor - YOU10.h * 1.02]], sp(t, A.agree - .05 + i * .12, .7), { col: rgba(GOLD.lit, .85), w: 3, dash: [10, 8] }));
          }
        }
      });
      const nu = so(t, A.gary - .3, .6) * (1 - so(t, A.e35 + .2, .5));
      if (nu > 0) { ctx.fillStyle = rgba(P.halo0, nu); ctx.fillRect(168, 452 - 80, 5, 147 * expoOut(nu)); }
      ser(ctx, t, 'Gary Marcus', 196, 452, 98, A.gary - .3, A.e35 + .7);
      cap(ctx, t, 'PROFESSOR EMERITUS, NYU', 200, 510, A.professor - .1, A.e35 + .7, { size: 26, col: INK.sub });
      say(ctx, t, words(s, '4.35', ['THE', 'LOUDEST', 'SKEPTIC']), A.e35 + .3);
      say(ctx, t, words(s, '4.36', ['A', 'WATCHDOG', 'FOR', ['A.I.', 'artificial'], ['·', 'like'], 'LIKE', 'FOR', 'MEDICINES']), A.e36 + .3);
      say(ctx, t, words(s, '4.37', ['THE', 'MAN', 'BETTING', 'AGAINST']), A.e37 + .3);
      say(ctx, t, words(s, '4.38', ['DISAGREE', 'ABOUT', 'THE', 'SPEED']), A.e38 + .3);
      say(ctx, t, words(s, '4.39', ['AGREE', ['·', 'who'], ['PEOPLE', 'who', GOLD.lit], ['IN', 'in'], 'CHARGE']), A.t40 - .65);
    },
  };
}

// ================================================================ K12 · 4.40–4.45 · the report with an empty line · your gold signature · the line runs on, the disc above it
// carries 5 weeks of tiles · BLAME falls through the disc onto the line · the light pad flips behind the report · its next sheet faces us,
// the pen strokes L→R on y≈522 → MR4 hard cut (5.01's strike runs on the same height in the same direction)
const REP = { x: 620, y: 440, w: 400, h: 540 }, SIGY = 650, SIGX = [450, 790], LINE12 = 1720, DISC12 = { x: 1260, y: 460, r: 95 }, WX12 = 1305, PAD12 = { x: 900, y: 400, w: 340 }, FIN = [530, 232, 860, 484];
const SIG = (() => { const pts = []; for (let i = 0; i <= 140; i++) { const u = i / 140, q = u * Math.PI * 2 * 4.5; pts.push([SIGX[0] + 30 + u * 270 + 12 * Math.cos(q + Math.PI / 2) * (.7 + .3 * Math.sin(u * 7)), SIGY - 18 - 15 * Math.sin(q) * (.55 + .45 * Math.sin(u * 4 + 1)) - u * 6]); } return pts; })();
const an12 = memo((s) => { const R = s.R, g = (ph, row) => G(s, ph, R[row] - .3);
  return { a: R['4.40'], checking: g('checking', '4.40'), e40: s.e('4.40'), t41: R['4.41'], signing: g('signing', '4.41'), result: g('result', '4.41'), e41: s.e('4.41'),
    t42: R['4.42'], machine: g('machine', '4.42'), carry: g('carry', '4.42'), weeks: g('weeks', '4.42'), e42: s.e('4.42'), t43: R['4.43'], cant: g('cant', '4.43'), blame: g('blame', '4.43'), e43: s.e('4.43'),
    t44: R['4.44'], calendar: g('calendar', '4.44'), stop: g('stop', '4.44'), e44: s.e('4.44'), t45: R['4.45'], patient: g('patient', '4.45'), write: g('write', '4.45'), e45: s.e('4.45') }; });
const K12CAM = (t, A) => camKeys(t, [[A.a - .4, 620, 495, 1.0], [A.signing - .3, 615, 540, 1.12], [A.result + .2, 630, 560, 1.2], [A.carry + .1, 1010, 490, 1.0], [A.e42 + .2, 1020, 488, 1.0],
  [A.blame + .3, 1030, 490, 1.0], [A.calendar + .2, 820, 490, 1.0], [A.e44, 810, 488, 1.0], [A.e45 + .4, 800, 486, 1.0]]);
const FALL12 = (t, A) => { const u = sp(t, A.blame - .62, .62); return lerp(-560, SIGY - 36, u * u); };
function K12(Tm, R) {
  const TCUT = Tm.MR(4);   // MR4: the hard cut into P3 (5.01) — the pen touches down 0.1 s before it
  return {
    id: '4.40', pre: .3, out: { k: 'cut' },
    draw(ctx, t, s) {
      const A = an12(s), c = K12CAM(t, A), ry = lerp(530, REP.y, so(t, A.a - .5, 1.3)), off = qo(t, A.patient - .9, 1.1), ox = -820 * off, oy = -20 * off, oa = 1 - clamp(off * 1.7);
      const du = co(t, A.machine - .35, .9) * (1 - qo(t, A.calendar - .4, .9)), lu = co(t, A.machine - .45, 1.0), wy = FALL12(t, A), land = sp(t, A.blame, 1);
      const tPass = A.blame - .62 + .62 * Math.sqrt((DISC12.y + 560) / (SIGY - 36 + 560)), hit = t > tPass ? Math.exp(-(t - tPass) * 5) : 0, shake = land > 0 && land < .5 ? Math.sin(land * 70) * 6 * Math.exp(-land * 9) : 0;
      ground(ctx, t, { glow: [960, 430, 1000, .3], stars: 50, snow: .4, warm: .15 });
      ctx.save(); ctx.translate(0, shake);
      cam(ctx, c.cx, c.cy, c.z, () => {
        // ---- 4.44 the light pad behind the report keeps flipping
        const pa = so(t, A.t44 - .5, .7) * (1 - sp(t, A.patient - .55, .35));
        if (pa > 0) K.lightCalendar(ctx, PAD12.x, PAD12.y, t, { w: PAD12.w, flips: K.flipsRamp(t, A.t44 - .4, 1.2, 3.6, 2.4), a: pa });
        ctx.save(); ctx.translate(ox, oy); ctx.globalAlpha *= oa;
        // ---- the report: an empty line · your signature in gold ink
        card(ctx, REP.x, ry, REP.w, REP.h, { thick: 2, glow: .25, face: (cc, w, h) => {
          T(cc, 'REPORT', w * .1, 62, { size: 26, weight: 700, col: PAPER.ink, spacing: .2 }); cc.fillStyle = rgba(GOLD.shade, .7); cc.fillRect(w * .1, 76, w * .22, 3);
          bars(cc, w * .1, 112, w * .8, 9, 30, { seed: 121 }); for (const k of [0, 2, 3, 5, 7]) K.tick(cc, w * .9 + 2, 108 + k * 30, 22, 1, GOLD.mark, 3);
          const ly = SIGY - (REP.y - REP.h / 2); cc.fillStyle = rgba(PAPER.ink, .7); cc.fillRect(w * .09, ly, w * .82, 2); K.cross(cc, w * .09 + 8, ly - 14, 18, 1, rgba(PAPER.ink, .6), 2);
          T(cc, 'SIGNATURE', w * .09, ly + 26, { size: 13, weight: 600, col: rgba(PAPER.ink, .55), spacing: .2 }); } });
        const su = sp(t, A.signing - .15, 1.5);
        if (su > 0) { ctx.save(); ctx.translate(0, ry - REP.y); const hd = K.pline(ctx, SIG, sineIO(su), { col: GOLD.lit, w: 3.6, glow: 10 }), pa2 = env(t, A.signing - .5, A.result + .6, .4, .5);
          if (pa2 > 0 && hd) K.pen(ctx, hd[0], hd[1], 2.25, 230, { a: pa2 }); ctx.restore(); }
        // ---- 4.42 the signature line runs on to the right; above it the disc carries five weeks of hour tiles
        if (lu > 0) { ctx.fillStyle = rgba(GOLD.lit, .75); ctx.fillRect(SIGX[1] + 6, SIGY - 1, (LINE12 - SIGX[1]) * lu, 2.5); glow(ctx, lerp(SIGX[1], LINE12, lu), SIGY, 40, .4 * (1 - sp(lu, .85, .15)), GOLD.lit); }
        if (du > 0) { const dy = DISC12.y - 640 * (1 - co(t, A.machine - .35, .9)) - 480 * qo(t, A.calendar - .4, .9);
          K.hourTiles(ctx, DISC12.x, dy - Math.sqrt(DISC12.r ** 2 - 71 ** 2) + 5, { n: 200, cols: 20, s: 6, grow: co(t, A.carry - .25, 1.2), a: du });
          K.machine(ctx, DISC12.x, dy, DISC12.r, t, { pupil: false, think: .4 + .6 * hit, a: du });
          if (hit > .01) { ctx.strokeStyle = rgba(CYAN.core, .8 * hit * du); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(DISC12.x, dy, DISC12.r * (1.05 + .6 * (1 - hit)), 0, 7); ctx.stroke(); } }
        // ---- 4.43 BLAME falls straight through the disc and lands on the line (hard accent)
        if (wy > -540) { ctx.save(); ctx.translate(WX12, wy);
          if (land > 0) { ctx.fillStyle = rgba(P.night0, .4); ctx.beginPath(); ctx.ellipse(0, 38, 56, 7, 0, 0, 7); ctx.fill(); }
          ctx.fillStyle = lin(ctx, -48, 0, 48, 0, [[0, STEEL.deep], [.45, STEEL.base], [.8, STEEL.lit], [1, STEEL.deep]]); ctx.beginPath(); ctx.moveTo(-34, -34); ctx.lineTo(34, -34); ctx.lineTo(48, 36); ctx.lineTo(-48, 36); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, -40, 13, Math.PI, 0); ctx.stroke();
          T(ctx, 'BLAME', 0, 12, { size: 17, weight: 700, col: P.night0, align: 'center', spacing: .14 }); ctx.restore();
          if (land > 0 && land < 1) { ctx.strokeStyle = rgba(GOLD.lit, .6 * (1 - land)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(WX12, SIGY, 60 + 120 * expoOut(land), 10 + 18 * expoOut(land), 0, 0, 7); ctx.stroke(); } }
        ctx.restore();
      });
      ctx.restore();
      // ---- 4.45 the pad's next sheet comes off and faces us; the pen hovers, then strokes L→R on y≈522 (rhymes with 5.01's strike across the cut)
      const fu = qo(t, A.patient - .7, 1.1);
      if (fu > 0) { const [px, py] = toS(c, PAD12.x, PAD12.y), pw = PAD12.w * c.z, ph = pw * 1.2, x = lerp(px, FIN[0] + FIN[2] / 2, fu), y = lerp(py, FIN[1] + FIN[3] / 2, fu), w = lerp(pw, FIN[2], fu), h = lerp(ph, FIN[3], fu);
        card(ctx, x, y, w, h, { style: 'light', r: 10, cglow: .8, rot: (1 - fu) * -.12, a: clamp(fu * 3), face: (cc, ww, hh) => { cc.fillStyle = rgba(CYAN.core, .22); for (let k = 0; k < 4; k++) cc.fillRect(ww * .1, hh * (.16 + k * .09), ww * (.3 + .1 * (k % 2)), 3); } });
        const tc = TCUT, arr = so(t, A.patient - .1, .85), lift = sp(t, tc - .5, .15) * (1 - sp(t, tc - .35, .25)), dn = sineIO(sp(t, tc - .35, .25)), st = Math.max(0, t - (tc - .1));
        let qx = lerp(lerp(930, 540, arr) + 6 * Math.sin(t * 1.7), 600, dn), qy = lerp(lerp(780, 466, arr) + 4 * Math.sin(t * 2.6) - 12 * lift, 522, dn);
        if (st > 0) { qx = 600 + 400 * st; qy = 522; ctx.save(); ctx.strokeStyle = GOLD.mark; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = K.shc(ctx, GOLD.lit); ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(600, 523); ctx.lineTo(qx, 522); ctx.stroke(); ctx.restore(); }
        if (arr > 0) K.pen(ctx, qx, qy, 2.25, 250, { a: clamp(arr * 2) });
      }
      say(ctx, t, words(s, '4.40', [['WHAT', 'what'], 'CHECKING', 'MEANS']), A.e40 + .3);
      say(ctx, t, words(s, '4.41', [['PEOPLE', 'people', GOLD.lit], ['·', 'signing'], 'SIGNING', 'THEIR', 'NAME']), A.e41 + .3);
      say(ctx, t, words(s, '4.42', [['CAN', 'may'], 'CARRY', ['5', 'five'], 'WEEKS', 'OF', 'WORK']), A.e42 + .2);
      say(ctx, t, words(s, '4.43', [["CAN'T", 'cant', STEEL.lit], 'CARRY', 'THE', 'BLAME']), A.e43 + .3);
      say(ctx, t, words(s, '4.44', [["DOESN'T", 'doesnt'], 'STOP', 'FOR', 'SIGNATURES']), A.e44 + .3);
      say(ctx, t, words(s, '4.45', ['WHAT', 'DOES', 'THE', 'MOST', 'PATIENT', 'SKEPTIC', ['WRITE', 'write'], ['ON', 'on'], ['IT?', 'it']]), Infinity);
    },
  };
}

export default async function p2_k4(Tm, R) {
  return [K1(Tm, R), K2(Tm, R), K3(Tm, R), K4(Tm, R), K5(Tm, R), K6(Tm, R), K8(Tm, R), K9(Tm, R), K10(Tm, R), K12(Tm, R)];
}
