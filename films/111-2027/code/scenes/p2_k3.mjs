// Film 111 · P2 · Kapitel 3a · 3.01–3.33 + Clip C2 Kokotajlo + Kanal-Call 1/Kurs-Satz
// Shots (docs/shots.md rows → one picture per sentence, transformations inside each shot):
//   S1 '3.01' (3.01–3.07) the forecast pages of chapter 2 in a row, weighed one by one → designed CUT (the dark card = the phone)
//   S2 '3.08' (3.08–3.19) night: you on the bed edge, phone in hand; the phone's glow writes your math in the air; the forecasts above
//                         (Kokotajlo, the probability bar, two discs, the self-flipping pad); back to the phone, two cards → portal (card A)
//   C2  Kokotajlo (video slot, placeholder plate until frames exist) → pull into slot 1
//   S5 '3.20' (3.20–3.33) the two slots, the tag YOUR JOB · SAFE?, his timeline, the hand on the pad, WE HAVE A SHOT., the channel ring,
//                         SUBSCRIBE, three frames, the pinned comment → the comment card becomes the phone of 3.34 (p2_k3b)
import * as K from '../lib/f111_p2.mjs';
const { W, H, P, GOLD, CYAN, PAPER, STEEL, INK, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, T } = K;
const { eo, qo, so, ei, sp, co, cam, ground, cap, ser, card, monthFace, pin, glow } = K;
export const ROWS = ["3.01", "3.02", "3.03", "3.04", "3.05", "3.06", "3.07", "3.08", "3.09", "3.10", "3.11", "3.12", "3.13", "3.14", "3.15", "3.16", "3.17", "3.18", "3.19", "C2", "3.20", "3.21", "3.22", "3.23", "3.24", "3.25", "3.26", "3.27", "3.28", "3.29", "3.30", "3.31", "3.32", "3.33"];

// ---------------------------------------------------------------- S1 · 3.01–3.07 · weigh the pages
// The row's centre card sits exactly where P1's gold "?" stood (960, 470): the "?" sinks into it, the deck spreads into the row.
export const S1_CARD = { w: 212, h: 300, y: 468, x0: 420, dx: 270 };
function S1(Tm, R) {
  const { w: CW, h: CH, y: Y, x0: X0, dx: DX } = S1_CARD;
  const C = [
    { mon: 'MAR', icon: 'pill', th: 6.5, pin: 0 },
    { mon: 'APR', icon: 'wreath', th: 2.6, tag: 0 },
    { mon: 'JUN', day: '28', icon: 'vial', th: 6.5, pin: 1 },
    { mon: 'JUL', icon: 'tiles', th: .35, dash: 1 },
    { mon: 'NOV', icon: 'building', th: 2.6, tag: 1 },
  ];
  const order = [0, 4, 1, 3, 2];   // stack: outer cards at the bottom, the centre card on top
  return {
    id: '3.01', pre: K.midroll(Tm, R, 2, '3.01'), out: { k: 'cut' },
    draw(ctx, t, s) {
      const t0 = s.a, tW = s.r('3.01'), tSome = s.r('3.02'), tFirm = s.w('firmer'), tFew = s.r('3.03'), tDates = s.w('dates already'), tOne = s.r('3.04'), tOnly = s.w('only where'),
        tBig = s.r('3.05'), tBuild = s.w('builders themselves'), tCourse = s.r('3.06'), tHope = s.w('hopeful'), tBut = s.r('3.07'), tPage = s.w('page may'), tNot = s.w('not feel'), tEnd = s.e('3.07');
      // the camera leans toward the page being weighed (continuous through the keys, never stops: the film's float runs on top)
      const cx = K.keys(t, [[t0, 960], [tSome, 960], [tFew + .2, 860], [tOne + .3, 1080], [tBig + .4, 960], [tBut + .3, 1000], [tEnd + .6, 1060]]);
      const z = K.zkeys(t, [[t0 - .5, .74], [t0, .82], [t0 + 1.8, 1], [tFew + .2, 1.05], [tOne + .3, 1.07], [tBig + .4, 1.01], [tBut + .3, .99], [tEnd + .6, 1.04]]);
      const sx = (wx) => 960 + (wx - cx) * z;
      ground(ctx, t, { glow: [sx(lerp(960, 1300, so(t, tBut, 2))), 470, 1150, .42] });
      // P1's warm "?" glow carries over the cut and shrinks into the centre card with the sinking "?"
      const qg = 1 - co(t, t0, .8); if (qg > 0) glow(ctx, 960, Y, lerp(150, 400, qg), .42 * qg, GOLD.lit);
      const shift = -DX / 2 * qo(t, tBut + .05, 1.0), dim = 1 - .3 * so(t, tPage, 1.4);
      cam(ctx, cx, Y, z, () => {
        // the sixth card: YOUR PAGE (dark, no glow) slides in from the right as the row makes room
        const u6 = co(t, tBut + .1, 1.25), x6 = lerp(2200, X0 + DX * 5 + shift, u6), y6 = Y + Math.sin(t * .7 + 6) * 2.5;
        if (u6 > 0) card(ctx, x6, y6, CW, CH, { style: 'dark', rot: .06 * (1 - u6) + Math.sin(t * .5 + 5) * .004, thick: 1.2, face: darkFace(t) });
        for (const i of order) {
          const c = C[i], d = Math.abs(i - 2), us = co(t, t0 + .12 + .07 * d, .95 + .14 * d);
          // weighed: firm pages settle lower, the thin one floats up a little (damped, like paper on a breath of air)
          const wy = K.spring(t, tFirm - .05 + i * .06, (c.th - 2.6) * 2.4, 1.3, 3.2);
          const x = lerp(960, X0 + DX * i, us) + shift, y = Y + Math.sin(t * .7 + i * 1.3) * 2.5 * (i === 2 ? .4 + .6 * us : us) + wy, rot = Math.sin(t * .5 + i) * .004 + (1 - us) * (i - 2) * .02;
          const th = lerp(.8, c.th, eo(t, tFirm - .1 + i * .06, .9));
          const a = i === 2 ? 1 : dim;
          // cyan tag (the builders' own forecast): slides up from behind the card's top edge
          if (c.tag != null) { const ut = co(t, tBuild - .05 + c.tag * .08, .6); if (ut > 0) tagPlate(ctx, x + 24, y - CH / 2 + lerp(28, -17, ut), 'BUILDERS', a, -.05 * ut); }
          const g = c.tag != null ? so(t, tHope - .15 + c.tag * .09, .9) * lerp(1, .6, so(t, tNot, 1.2)) : 0;
          const face = monthFace(c.mon, c.day, c.icon, { t });
          const faceIn = i === 2 ? (cc, ww, hh) => { qFace(cc, ww, hh, t, t0); cc.save(); const k = eo(t, t0 + .45, .6); cc.globalAlpha *= k; cc.translate(0, (1 - k) * 24); face(cc, ww, hh); cc.restore(); } : face;
          if (c.dash) {   // JUL: the paper drains away top → bottom, a dashed outline stays (only where the pace leads)
            const ud = so(t, tOnly + .1, 1.1);
            if (ud > 0) card(ctx, x, y, CW, CH, { style: 'dashed', t, a: a * clamp(ud * 1.6), rot, face: monthFace(c.mon, c.day, c.icon, { t, ink: P.cream }) });
            ctx.save(); ctx.beginPath(); ctx.rect(x - CW, y - CH / 2 + CH * ud, CW * 2.2, CH * 1.5); ctx.clip();
            card(ctx, x, y, CW, CH, { thick: th, rot, a, face }); ctx.restore();
          } else card(ctx, x, y, CW, CH, { thick: th, rot, a, glow: g, face: faceIn });
          if (c.pin != null) pin(ctx, x + CW * .3, y - CH / 2 + 6, sp(t, tDates + c.pin * .22, .5), { s: 1.2 });
        }
      }, 960, Y);
      // the spoken label of each sentence (Inter caps, one at a time, rising from an invisible baseline)
      const L = (txt, a, b, o) => cap(ctx, t, txt, 960, 752, a, b, { align: 'center', size: 30, ...o });
      L('WEIGH THE PAGES', tW, tSome - .05);
      L('SOME FIRMER THAN OTHERS', tSome + .05, tFew + .45);
      L('DATE SET', tDates, tOne - .02);
      L('ONLY WHERE THE PACE LEADS', tOnly, tBig - .02);
      L("THE BUILDERS' OWN FORECAST", tBig + .05, tCourse + .3);
      L('HOPEFUL', tHope - .05, tBut + .4, { gold: true });
      L('YOUR PAGE', tPage, Infinity);
    },
  };
}
// the centre card first carries P1's gold "?" (same place, same gold), which sinks into the page
function qFace(ctx, w, h, t, t0) {
  const k = Math.pow(clamp((t - t0) / .66), 1.5); if (k >= 1) return;   // starts sinking on the cut (no frozen first frames)
  ctx.save(); ctx.globalAlpha *= 1 - k; T(ctx, '?', w / 2, h * .66 + k * h * .5, { size: h * .62, serif: true, col: GOLD.lit, align: 'center', glow: true }); ctx.restore();
}
const darkFace = (t) => (ctx, w, h) => {
  ctx.fillStyle = rgba(STEEL.base, .55); ctx.fillRect(w * .11, h * .17, w * .36, 3);
  ctx.fillStyle = rgba(STEEL.base, .4); ctx.fillRect(w * .1, h * .33, w * .8, 2);
  for (let i = 1; i <= 4; i++) { ctx.fillStyle = rgba(STEEL.deep, .9); ctx.fillRect(w * .1, h * (.33 + i * .13), w * .8, 1.5); }
};
function tagPlate(ctx, x, y, text, a = 1, rot = 0) {
  const size = 15, w = K.capsW(text, size, .16) + 30, h = 30;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  glow(ctx, 0, 0, w * .9, .18, CYAN.body);
  ctx.fillStyle = K.lin(ctx, 0, -h / 2, 0, h / 2, [[0, CYAN.core], [1, CYAN.body]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();
  T(ctx, text, 0, size * .36, { size, weight: 600, col: CYAN.deep, align: 'center', spacing: .16 }); ctx.restore();
}

// ---------------------------------------------------------------- S2 · 3.08–3.19 · night, the phone, your math in the air
// One continuous camera: close on the phone (the dark card's rectangle, same place) → pull back to you on the bed edge → the phone's
// glow writes the chain → the forecast line cracks its last link → bars → the boldest bar rises as a gold line (the camera follows it)
// into Kokotajlo's name card → probability bar → disc builds disc → the pad flips itself → its sheets fall back into the phone (the camera
// follows them) → two cards and two slots → cards turn → portal into card A (clip C2).
const BEDW = K.BED;
export const S2_CARDS = { a: [1120, 300], b: [1330, 300], w: 180, h: 101, slotY: 440 };
const S2_CAM = (t, A) => {
  const K3 = [[A.a0, 1006, 676, 1.5], [A.phone + .4, 1080, 560, 1.08], [A.t10, 1000, 520, 1.14], [A.t12, 950, 560, 1.18], [A.t13 - .35, 950, 560, 1.2], [A.t13 + .75, 1040, -400, 1.25],
    [A.t15 - .2, 1050, -410, 1.24], [A.t15 + .9, 1050, -250, 1.2], [A.t16 + 1, 1045, -265, 1.2], [A.t17 - .25, 1045, -255, 1.22], [A.t17 + 1.2, 1150, 450, 1.38], [A.e19 + .6, 1150, 440, 1.46]];
  return { cx: K.keys(t, K3.map((k) => [k[0], k[1]])), cy: K.keys(t, K3.map((k) => [k[0], k[2]])), z: K.zkeys(t, K3.map((k) => [k[0], k[3]])) };
};
const toS = (c, x, y) => [960 + (x - c.cx) * c.z, 540 + (y - c.cy) * c.z];
// the two cards of 3.18/3.19 (world): out of the phone screen, up into the air above the slots
function s2Card(t, A, i) {
  const [tx, ty] = i ? S2_CARDS.b : S2_CARDS.a, [px, py] = BEDW.phone, u = co(t, A.t18 + .05 + i * .12, .85);
  return { u, x: lerp(px - 4, tx, u), y: lerp(py - 8, ty, u) + Math.sin(t * .8 + i * 2) * 3 * u, k: lerp(.2, 1, u), rot: (1 - u) * (i ? .25 : -.3) + Math.sin(t * .6 + i) * .006 };
}
function S2(Tm, R) {
  let AN = null;
  const an = (s) => AN || (AN = {
    a0: s.a, t08: s.r('3.08'), late: s.w('late at night'), phone: s.w('phone in hand'),
    t09: s.r('3.09'), machine: s.w('machine can'), can: s.w('can do my'), do: s.w('do my job'), my: s.w('my job by'), job: s.w('job by'),
    end: s.w('end of next'), of: s.w('of next year'), next: s.w('next year'), year: s.w('year, I'), lose: s.w('lose it'), it: s.w('it that same'), same: s.w('same year'),
    t10: s.r('3.10'), logical: s.w('logical'), t11: s.r('3.11'), other: s.w('otherwise'), t12: s.r('3.12'), bold: s.w('boldest'),
    t13: s.r('3.13'), kok: s.w('Kokotajlo'), t14: s.r('3.14'), slightly: s.w('slightly'), more: s.w('more likely'), likely: s.w('likely than'), than: s.w('than not'), not: s.w('not that'),
    nextY: s.w('next year, machines'), art: s.w('artificial'), research: s.w('research entirely'), entirely: s.w('entirely'), e14: s.e('3.14'),
    t15: s.r('3.15'), people: s.w('people who build'), build: s.w('build the machines'), e15: s.e('3.15'),
    t16: s.r('3.16'), cal: s.w('calendar starts'), turning: s.w('turning its own'), t17: s.r('3.17'), ask: s.w('ask him'), t18: s.r('3.18'), t19: s.r('3.19'), out: s.w('outthink'), losing: s.w('losing'), e19: s.e('3.19'),
  });
  return {
    id: '3.08', pre: .2,
    out: { k: 'portal', lead: .55, dur: 1.3, radius: 10, win: (t, s) => { const A = an(s), c = S2_CAM(t, A), q = s2Card(t, A, 0), [x, y] = toS(c, q.x, q.y), w = S2_CARDS.w * q.k * c.z, h = S2_CARDS.h * q.k * c.z; return [x - w / 2, y - h / 2, w, h]; } },
    draw(ctx, t, s) {
      const A = an(s), c = S2_CAM(t, A);
      ground(ctx, t, { glow: [toS(c, 1250, 560)[0], 520, 1150, .4], stars: 70 });
      const typed = so(t, A.a0 + .3, A.t09 - A.a0 - .3);   // the note on the phone fills while you do the math
      // the screen is dark at the cut (the dark card's rectangle), then lights with one flicker; its glow breathes
      const on = smooth(sp(t, A.a0 + .3, .12)) * (1 - .6 * Math.exp(-(((t - A.a0 - .55) / .05) ** 2))) * (.93 + .07 * Math.sin(t * 9.1) * Math.sin(t * 3.7));
      const flare = on * (1 + .7 * Math.sin(Math.PI * sp(t, A.t17 + .1, 1.2)));
      cam(ctx, c.cx, c.cy, c.z, () => {
        K.bedroom(ctx, t, { screen: K.notesScreen(typed, t, { cursor: 1, on }), glow: flare });
        chainGfx(ctx, t, A);
        upperGfx(ctx, t, A);
        cardsGfx(ctx, t, A);
      });
      const L = (txt, a, b, o) => cap(ctx, t, txt, o?.x ?? 760, 800, a, b, { align: 'center', size: 30, ...o });
      L('LOGICAL', A.logical - .1, A.t11 - .05, { gold: true });
      L('THE FORECASTS SAY OTHERWISE', A.t11 + .05, A.t12 - .05);
      L('EVEN THE BOLDEST', A.t12 + .05, A.t13 + .1);
      L('MACHINES BUILD THE MACHINES', A.t15 + .15, A.t16 + .3, { x: 960 });
      L('THE CALENDAR TURNS ITS OWN PAGES', A.cal - .1, A.t17 + .1, { x: 960 });
      L('ASK HIM', A.ask - .05, A.t18 - .05, { x: 1000 });
      L('WHICH COMES FIRST?', A.t18 + .05, A.out - .3, { x: 1000 });
    },
  };
}
// the chain your phone writes into the air (3.09–3.12): three pills, words as spoken; arrows glow (logical); the last link cracks
function chainGfx(ctx, t, A) {
  const X = 560, ys = [300, 420, 540], gl = so(t, A.logical - .25, .6) * (1 - .6 * so(t, A.t11 + .4, .8));
  const dimAll = lerp(1, .72, so(t, A.t13 + .4, 1.2));
  const slide = co(t, A.t11 + .55, 1.1), crack = eo(t, A.other - .05, .5);
  ctx.save(); ctx.globalAlpha *= dimAll;
  const n3x = X + 300 * slide, [px, py] = BEDW.phone;
  const N = [
    [X, ys[0], [['MACHINE', A.machine], ['CAN', A.can], ['DO', A.do], ['MY', A.my], ['JOB', A.job]]],
    [X, ys[1], [['END', A.end], ['OF', A.of], ['NEXT', A.next], ['YEAR', A.year - .35]]],
    [n3x, ys[2], [['I', A.lose - .15], ['LOSE', A.lose], ['IT', A.it]]],
  ];
  // threads of light from the phone to the pill being written
  N.forEach(([x, y, ws], i) => { const k = sp(t, ws[0][1] - .3, ws[ws.length - 1][1] - ws[0][1] + .9); if (k <= 0 || k >= 1) return; const a = Math.sin(Math.PI * k);
    ctx.save(); ctx.globalAlpha *= a * .7; ctx.strokeStyle = rgba('#cfe0ff', .55); ctx.lineWidth = 1.6; ctx.shadowColor = K.shc(ctx, '#9db8ff'); ctx.shadowBlur = 10;
    const w = pillW(ws, t), ex = x + w; ctx.beginPath(); ctx.moveTo(px - 18, py - 30); ctx.quadraticCurveTo((px + ex) / 2, Math.min(py, y) - 120, ex + 6, y); ctx.stroke(); ctx.restore(); });
  // arrows (cream; gold while "logical"); the second link is labelled SAME YEAR and cracks when the forecasts arrive
  const arrowCol = mixHex('#cfd8ff', GOLD.lit, gl);
  const a1 = sp(t, A.end - .35, .45), a2 = sp(t, A.lose - .45, .45);
  K.arrow(ctx, X + 40, ys[0] + 30, X + 40, ys[1] - 30, a1, { col: rgba(arrowCol, .9), w: 3, head: 12, glow: 14 * gl });
  if (a2 > 0) {
    const x0 = X + 40, y0 = ys[1] + 30, x1 = n3x + 40, y1 = ys[2] - 30, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, gap = 16 * crack;
    const col = rgba(mixHex(arrowCol, STEEL.base, crack), .9);
    if (crack <= 0) K.arrow(ctx, x0, y0, x1, y1, a2, { col, w: 3, head: 12, glow: 14 * gl });
    else {   // the link breaks in the middle: two halves pull apart, jagged ends
      const ang = Math.atan2(y1 - y0, x1 - x0), dx = Math.cos(ang), dy = Math.sin(ang), nx = -dy, ny = dx;
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(mx - dx * gap + nx * 5, my - dy * gap + ny * 5); ctx.lineTo(mx - dx * (gap - 6) - nx * 3, my - dy * (gap - 6) - ny * 3); ctx.lineTo(mx - dx * (gap + 4) - nx * 7, my - dy * (gap + 4) - ny * 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(mx + dx * gap - nx * 5, my + dy * gap - ny * 5); ctx.lineTo(mx + dx * (gap - 6) + nx * 3, my + dy * (gap - 6) + ny * 3); ctx.lineTo(mx + dx * (gap + 4) + nx * 6, my + dy * (gap + 4) + ny * 6); ctx.moveTo(mx + dx * (gap + 4) + nx * 6, my + dy * (gap + 4) + ny * 6); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x1 - Math.cos(ang - .5) * 12, y1 - Math.sin(ang - .5) * 12); ctx.lineTo(x1, y1); ctx.lineTo(x1 - Math.cos(ang + .5) * 12, y1 - Math.sin(ang + .5) * 12); ctx.stroke(); ctx.restore();
    }
    // the link's label: SAME YEAR (struck in gold once it cracks)
    const lx = mx + 26, ly = my + 8;
    cap(ctx, t, 'SAME', lx, ly, A.same - .05, Infinity, { size: 20, col: '#cfd8ff' }); cap(ctx, t, 'YEAR', lx + K.capsW('SAME ', 20, .16), ly, A.same + .28, Infinity, { size: 20, col: '#cfd8ff' });
    K.strike(ctx, lx - 6, ly - 7, lx + K.capsW('SAME YEAR', 20, .16) + 4, sp(t, A.other + .15, .5), { w: 4, tilt: -3 });
  }
  N.forEach(([x, y, ws]) => pill(ctx, t, x, y, ws));
  ctx.restore();
  // the forecast line slides in under the chain (years 2027 → 2030), the bars of 3.12 stand on it
  const fl = co(t, A.t11 - .05, 1.0), fade = 1 - so(t, A.t13 + .8, 1.2);
  if (fl > 0 && fade > 0) {
    ctx.save(); ctx.globalAlpha *= fade; const off = (1 - fl) * -520, y = 690;
    ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(430 + off, y); ctx.lineTo(1150 + off, y); ctx.stroke();
    ['2027', '2028', '2029', '2030'].forEach((yr, i) => { const x = 470 + i * 220 + off; ctx.fillStyle = rgba(P.cream, .55); ctx.fillRect(x - 1, y - 8, 2, 16); T(ctx, yr, x, y + 36, { size: 18, weight: 600, col: INK.sub, align: 'center', spacing: .12, a: fl }); });
    ctx.restore();
    // bars (forecasts): rise on the line; the tallest lights gold ("even the boldest") and later rises as the gold line of 3.13
    const HB = [44, 72, 56, 132, 86], bx = (i) => 600 + i * 60;
    HB.forEach((h, i) => { if (i === 3) return; const u = co(t, A.t12 + .05 + i * .06, .7); if (u <= 0) return; K.vbar(ctx, bx(i), y - 2, 22, h * u, { col: 'cream', a: .75 * fade, r: 6 }); });
  }
}
export const pillW = (ws, t) => { let w = 40; ws.forEach(([s0, tw], i) => { w += (K.capsW(s0, 24, .14) + (i ? 13 : 0)) * eo(t, tw - .1, .35); }); return w; };
// a pill of light whose width grows with the words spoken so far (left anchored: written words never move)
export function pill(ctx, t, x, y, ws) {
  const w = pillW(ws, t), u0 = eo(t, ws[0][1] - .2, .4); if (u0 <= 0) return; const h = 56;
  ctx.save(); ctx.globalAlpha *= clamp(u0 * 2);
  glow(ctx, x + w / 2, y, w * .7, .08, '#9db8ff');
  ctx.fillStyle = rgba(P.night0, .6); ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = rgba('#dfe8ff', .85); ctx.lineWidth = 2.2; ctx.shadowColor = K.shc(ctx, '#9db8ff'); ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;
  let xx = x + 20; ws.forEach(([s0, tw]) => { cap(ctx, t, s0, xx, y + 9, tw - .08, Infinity, { size: 24, spacing: .14, col: P.cream }); xx += K.capsW(s0, 24, .14) + 13; });
  ctx.restore();
}
// 3.12 → 3.13: the boldest bar lights gold, then shoots up as a line; its top becomes the gold rule of Kokotajlo's name card
const RULE = { x: 780, top: -580, bot: -485 }, UP = -150;   // the forecasts' space above the room
function goldLine(ctx, t, A) {
  const u = co(t, A.t12 + .23, .7); if (u <= 0) return;
  const lit = so(t, A.bold - .2, .5), base = 688, h0 = 132 * u;
  const top = lerp(base - h0, RULE.top, co(t, A.t13 - .2, .75)), bot = lerp(base, RULE.bot, qo(t, A.t13 + .2, .9)), w = lerp(22, 5, so(t, A.t13 - .05, .7));
  ctx.save(); ctx.fillStyle = K.lin(ctx, 0, top, 0, bot, [[0, mixHex(PAPER.lit, GOLD.core, lit)], [1, mixHex(PAPER.edge, GOLD.base, lit)]]);
  if (lit > 0) { ctx.shadowColor = K.shc(ctx, GOLD.mark, .8 * lit); ctx.shadowBlur = 26 * lit; }
  ctx.beginPath(); ctx.roundRect(RULE.x - w / 2, top, w, bot - top, [Math.min(6, w / 2), Math.min(6, w / 2), 0, 0]); ctx.fill(); ctx.restore();
}
// 3.13–3.16 above the room: name card · probability bar · disc builds disc · the pad turns its own pages · sheets fall into the phone
function upperGfx(ctx, t, A) {
  const off = so(t, A.t15 - .1, .9), fadeTop = 1 - off;   // name card + bar hand over to the discs
  if (fadeTop > 0) { ctx.save(); ctx.globalAlpha *= fadeTop; ctx.translate(0, -50 * off); goldLine(ctx, t, A); ctx.restore(); }
  if (fadeTop > 0 && t > A.t13 - .2) {
    ctx.save(); ctx.globalAlpha *= fadeTop; ctx.translate(0, -50 * off);
    ser(ctx, t, 'DANIEL KOKOTAJLO', RULE.x + 28, RULE.bot - 24, 64, A.kok - .05, Infinity, { glow: true });
    cap(ctx, t, 'AI FUTURES PROJECT', RULE.x + 30, RULE.bot + 14, A.kok + .25, Infinity, { size: 22, col: INK.sub });
    // probability bar 0–100 % (one axis; the fill stops just past half)
    const X0 = RULE.x, X1 = RULE.x + 700, Y = -205 + UP, tr = so(t, A.t14 + .05, .7);
    if (tr > 0) {
      ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(X0, Y - 15, (X1 - X0) * tr, 30, 15); ctx.fill();
      ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 2; ctx.stroke();
      const f = .47 * co(t, A.slightly - .05, .75) + .09 * so(t, A.likely - .2, A.not + .4 - A.likely);
      if (f > 0) { const wf = (X1 - X0) * f; glow(ctx, X0 + wf, Y, 120, .25, CYAN.body); ctx.fillStyle = K.lin(ctx, X0, 0, X0 + wf, 0, [[0, CYAN.deep], [1, CYAN.body]]); ctx.beginPath(); ctx.roundRect(X0 + 2, Y - 12, wf - 2, 24, [12, 6, 6, 12]); ctx.fill(); }
      [[0, '0'], [.5, '50 %'], [1, '100 %']].forEach(([q, s0], i) => { const k = so(t, A.t14 + .4 + i * .08, .5), x = X0 + (X1 - X0) * q; ctx.save(); ctx.globalAlpha *= k;
        ctx.strokeStyle = rgba(P.cream, q === .5 ? .7 : .4); ctx.lineWidth = 2; if (q === .5) ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(x, Y - 26); ctx.lineTo(x, Y + 26); ctx.stroke(); ctx.setLineDash([]);
        T(ctx, s0, x, Y + 52, { size: 17, weight: 600, col: INK.sub, align: 'center', spacing: .12 }); ctx.restore(); });
      K.spoken(ctx, t, [['SLIGHTLY', A.slightly], ['MORE', A.more], ['LIKELY', A.likely], ['THAN', A.than], ['NOT', A.not]], X0 + (X1 - X0) * .56, Y + 112, Infinity, { size: 24, align: 'center', col: P.cream });
      K.spoken(ctx, t, [['2027', A.nextY], ['·', A.nextY + .25], ['A.I.', A.art], ['RESEARCH', A.research], ['·', A.research + .3], ['FULLY', A.entirely], ['BY', A.entirely + .15], ['MACHINES', A.entirely + .3]], X0, Y - 52, Infinity, { size: 22, col: CYAN.core });
    }
    ctx.restore();
  }
  // 3.15: the fill's end becomes a disc; that disc draws a second disc out of lines
  const D1 = [930, 10 + UP], D2 = [1170, 10 + UP], r = 46, e1 = co(t, A.t15 - .05, .95);
  const fadeLow = 1 - so(t, A.t17 + .2, 1.0);
  if (e1 > 0 && fadeLow > 0) {
    ctx.save(); ctx.globalAlpha *= fadeLow;
    const sx = RULE.x + 700 * .56, sy = -205 + UP - 50 * off, cxm = lerp(sx, D1[0], e1), cym = lerp(sy, D1[1], e1) - Math.sin(Math.PI * e1) * 70;
    K.machine(ctx, cxm, cym, lerp(6, r, e1), t, { pupil: false });
    const ln = sp(t, A.people - .05, .9), fill2 = so(t, A.build - .1, .8);
    if (ln > 0) for (let i = 0; i < 12; i++) {
      const q = i / 12 * Math.PI * 2, k = clamp(ln * 1.6 - i * .05); if (k <= 0) continue; const tx = D2[0] + Math.cos(q) * r, ty = D2[1] + Math.sin(q) * r, fx = D1[0] + r * .9 * Math.sign(tx - D1[0] || 1), fy = D1[1] + (ty - D1[1]) * .4;
      ctx.save(); ctx.globalAlpha *= 1 - fill2 * .85; K.pline(ctx, [[fx, fy], [lerp(fx, tx, .55), lerp(fy, ty, .55) - 18], [tx, ty]], k, { col: rgba(CYAN.core, .8), w: 2, glow: 8, gcol: CYAN.body }); ctx.restore();
    }
    if (ln > .6) { ctx.save(); ctx.strokeStyle = rgba(CYAN.core, .8 * (1 - fill2)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(D2[0], D2[1], r, -Math.PI / 2, -Math.PI / 2 + 6.28 * sp(ln, .6, .4)); ctx.stroke(); ctx.restore(); }
    if (fill2 > 0) K.machine(ctx, D2[0], D2[1], r, t + 1.3, { pupil: false, a: fill2 });
    // 3.16: rings rise from the new disc and become the light pad, which then flips by itself, faster and faster
    const PAD = [1050, -250 + UP], pw = 230, ph = 276, pa = so(t, A.t16 + .7, .6);
    for (let i = 0; i < 3; i++) { const k = co(t, A.t16 + .1 + i * .15, .95); if (k <= 0 || k >= 1) continue; const w = lerp(2 * r, pw, k), h = lerp(2 * r, ph, k), x = lerp(D2[0], PAD[0], k), y = lerp(D2[1], PAD[1], k);
      ctx.save(); ctx.globalAlpha *= (1 - k) * .9 + .1; ctx.strokeStyle = rgba(CYAN.core, .75); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, lerp(r, 6, k)); ctx.stroke(); ctx.restore(); }
    const padA = pa * (1 - so(t, A.t17 + .5, .8));
    if (padA > 0) K.lightCalendar(ctx, PAD[0], PAD[1], t, { w: pw, flips: K.flipsRamp(t, A.t16 + 1.1, 1, 9, 2.8), a: padA });
    // 3.17: the sheets fall out of the pad into the phone (the camera follows them down)
    const [px, py] = BEDW.phone;
    for (let i = 0; i < 7; i++) { const k = qo(t, A.t17 - .3 + i * .11, 1.15); if (k <= 0 || k >= 1) continue; const q = sineIO(k);
      const x = (1 - q) * (1 - q) * PAD[0] + 2 * (1 - q) * q * 1360 + q * q * (px - 10), y = (1 - q) * (1 - q) * PAD[1] + 2 * (1 - q) * q * 40 + q * q * (py - 10), sc = lerp(.42, .08, q);
      ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * k) * .9; ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, y); ctx.rotate(lerp(0, .5, q) * (i % 2 ? 1 : -1));
      ctx.fillStyle = rgba(CYAN.body, .22); ctx.strokeStyle = rgba(CYAN.core, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.rect(-pw * sc / 2, -ph * sc / 2, pw * sc, ph * sc); ctx.fill(); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }
}
// 3.18 / 3.19: two cards out of the phone, two slots 1ST · 2ND; the cards turn face up on their words
function cardsGfx(ctx, t, A) {
  if (t < A.t18 - .2) return;
  const { w, h, slotY } = S2_CARDS;
  [S2_CARDS.a, S2_CARDS.b].forEach(([x], i) => { const k = so(t, A.t18 + .25 + i * .1, .6); if (k <= 0) return;
    ctx.save(); ctx.globalAlpha *= k; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 8; ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(x - w / 2, slotY - h / 2, w, h, 8); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    cap(ctx, t, i ? '2ND' : '1ST', x, slotY + h / 2 + 40, A.t18 + .45 + i * .1, Infinity, { size: 20, align: 'center', col: INK.sub }); });
  for (let i = 0; i < 2; i++) { const q = s2Card(t, A, i); if (q.u <= 0) continue; const fl = so(t, (i ? A.losing : A.out) - .25, .55);
    flipCard(ctx, t, q.x, q.y, w * q.k, h * q.k, fl, q.rot, i ? cardFaceB : cardFaceA, clamp(q.u * 4)); }
}
// a 16:9 paper card turning over (scaleX through 0): back = a small gold "?", front = face(ctx, w, h)
export function flipCard(ctx, t, x, y, w, h, u, rot, face, a = 1) {
  const k = Math.cos(Math.PI * clamp(u)), front = k < 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(Math.max(.02, Math.abs(k)), 1);
  card(ctx, 0, 0, w, h, { r: 8, a, thick: .8, face: front ? face : (c, ww, hh) => T(c, '?', ww / 2, hh * .7, { size: hh * .55, serif: true, col: GOLD.base, align: 'center' }) });
  ctx.restore();
}
export const cardFaceA = (ctx, w, h, ink = PAPER.ink) => {   // SMARTER MACHINES: the disc above small figures (ink ≠ paper ink = ghost)
  T(ctx, 'SMARTER MACHINES', w / 2, h * .25, { size: h * .13, weight: 600, col: ink, align: 'center', spacing: .12 });
  const cx = w / 2, cy = h * .5; ctx.fillStyle = ink === PAPER.ink ? K.rad(ctx, cx, cy, h * .14, [[0, CYAN.core], [.6, CYAN.body], [1, CYAN.deep]]) : rgba(ink, .7); ctx.beginPath(); ctx.arc(cx, cy, h * .12, 0, 7); ctx.fill();
  ctx.fillStyle = ink; for (let i = -2; i <= 2; i++) { const px = cx + i * w * .09, py = h * .86; ctx.beginPath(); ctx.arc(px, py - h * .13, h * .035, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(px, py, h * .045, h * .08, 0, Math.PI, 0); ctx.fill(); }
};
export const cardFaceB = (ctx, w, h, ink = PAPER.ink) => {   // JOBS LOST: an empty desk
  T(ctx, 'JOBS LOST', w / 2, h * .25, { size: h * .13, weight: 600, col: ink, align: 'center', spacing: .12 });
  K.ic(ctx, 'desk', w / 2, h * .64, h * .5, { ink });
};


// ---------------------------------------------------------------- C2 → S5 · 3.20–3.33 · first smarter, then jobs · your page · a shot · the channel
// One continuous camera in the same night room. The clip shrinks into slot 1 (card A) → card B drops into slot 2 → the reverse order as a
// steel ghost, struck → a tag drops from slot 2 (YOUR JOB · SAFE?) and turns (FOREVER, struck) → the tag becomes the last page of his fast
// timeline; the cyan pages deal out leftwards and turn in order → they gather into the light pad; your gold hand slows it → the hand's
// light becomes the quote mark → WE HAVE A SHOT. → the full stop rises and opens into the channel's gold ring → pulse → SUBSCRIBE → three
// frames → SOON → the pinned comment → the comment card falls into your phone (the camera follows it down to the framing of 3.10 = S6).
export const S5_W = { s1: [1120, 440], s2: [1330, 440], w: 180, h: 101 };
export const CAM_310 = [1000, 520, 1.14];   // the framing of 3.10 (chain + you): S5 ends here, S6 (3.34, p2_k3b) starts here
const S5_START = [1150, 440, 1.46];        // = S2's last framing (the slots): the clip pulls back into slot 1
export const C2_INTO = (() => { const [cx, cy, z] = S5_START, [x, y] = S5_W.s1, w = S5_W.w * z, h = S5_W.h * z; return [960 + (x - cx) * z - w / 2, 540 + (y - cy) * z - h / 2, w]; })();
const GY = 612, TAG = [1330, 491], ROWY = 610, PX = [330, 480, 630, 780, 930], PW = 112, PAD = [640, 470], PADW = 220;
const QY = 200, RING = { x: 800, y: -70, r: 150 }, FY = 140, FX = [530, 800, 1070], FW = 230, FH = 144, CY = 310;
const S5_CAM = (t, A) => {
  const KS = [[A.a0 - 1, ...S5_START], [A.t20 + .7, ...S5_START], [A.t21 + .1, 1180, 452, 1.42], [A.t22 - .1, 1205, 505, 1.32], [A.t23 + .3, 1235, 522, 1.3], [A.e24, 1245, 530, 1.33],
    [A.t25 + .15, 1240, 532, 1.32], [A.t25 + 1.55, 870, 565, .98], [A.t26, 835, 560, 1.0], [A.t26 + 1.2, 700, 500, 1.16], [A.t27 - .05, 690, 484, 1.2],
    [A.t27 + 1.2, 760, 270, 1.14], [A.t28 + .2, 765, 262, 1.15], [A.t28 + 1.8, 800, 20, 1.0], [A.t30 - .3, 800, 30, 1.0], [A.t31 + .6, 800, 150, 1.18], [A.e33 - .35, 800, 165, 1.2], [A.end, ...CAM_310]];
  return { cx: K.keys(t, KS.map((k) => [k[0], k[1]])), cy: K.keys(t, KS.map((k) => [k[0], k[2]])), z: K.zkeys(t, KS.map((k) => [k[0], k[3]])) };
};
// pages turned by the pad: rate r0 from ts (eased in), slowing to r1 after tp (time constant tau); continuous rate, no jumps
function flipInt(t, ts, tp, r0, r1, tau) {
  if (t <= ts) return 0; const ramp = (x) => x - .4 * (1 - Math.exp(-x / .4));
  if (t <= tp) return r0 * ramp(t - ts); const d = t - tp;
  return r0 * ramp(tp - ts) + r1 * d + (r0 - r1) * tau * (1 - Math.exp(-d / tau));
}
function S5(Tm, R) {
  let AN = null;
  const an = (s) => AN || (AN = {
    a0: s.a, t20: s.r('3.20'), smarter: s.w('smarter'), than: s.w('than us'), us: s.w('us'),
    t21: s.r('3.21'), then: s.w('then do'), lose: s.w('lose their'), jobs: s.w('jobs'),
    t22: s.r('3.22'), the: s.w('the other'), other: s.w('other way'), way: s.w('way around'), around: s.w('around'),
    t23: s.r('3.23'), safe: s.w('safe'), t24: s.r('3.24'), forever: s.w('forever'), e24: s.e('3.24'),
    t25: s.r('3.25'), fast: s.w('fast timeline'), timeline: s.w('timeline'), isnt: s.w('isnt'), the1: s.w('the first'), first: s.w('first page'), page: s.w('page to'), to: s.w('to turn'), turn: s.w('turn'),
    t26: s.r('3.26'), people: s.w('people could'), could: s.w('could slow'), slow: s.w('slow the'), cal: s.w('calendar down'), down: s.w('down'),
    t27: s.r('3.27'), we: s.w('we have'), have: s.w('have a'), a: s.w('a shot'), shot: s.w('shot'),
    t28: s.r('3.28'), betting: s.w('betting'), sup: s.w('superintelligence'), good: s.w('good news'), news: s.w('news for'), for: s.w('for everyone'), every: s.w('everyone'),
    t29: s.r('3.29'), you: s.w('you take'), take: s.w('take it'), it: s.w('it with'), with: s.w('with us'), t30: s.r('3.30'),
    t31: s.r('3.31'), how: s.w('how films'), films: s.w('films like'), like: s.w('like this'), this: s.w('this are'), are: s.w('are made'), made: s.w('made'),
    t32: s.r('3.32'), soon: s.w('soon'), t33: s.r('3.33'), wait: s.w('waitlist'), pinned: s.w('pinned'), e33: s.e('3.33'), end: R['3.34'] ?? s.e('3.33') + .8,
  });
  return {
    id: '3.20', pre: 0, out: { k: 'cut' },
    draw(ctx, t, s) {
      const A = an(s), c = S5_CAM(t, A);
      ground(ctx, t, { glow: [960, 470, 1150, .4], stars: 70 });
      const land = Math.exp(-(((t - A.end + .24) / .12) ** 2));   // the comment card lands in the phone: the screen flares once
      cam(ctx, c.cx, c.cy, c.z, () => {
        K.bedroom(ctx, t, { screen: K.notesScreen(1, t, { cursor: 1, on: 1 }), glow: 1 + .9 * land });
        slotsGfx(ctx, t, A); tagGfx(ctx, t, A); rowGfx(ctx, t, A); padGfx(ctx, t, A);
        const dot = quoteGfx(ctx, t, A); channelGfx(ctx, t, A, dot);
      });
      const L = (words, tout, o) => K.spoken(ctx, t, words, o?.x ?? 960, 800, tout, { size: 30, align: 'center', col: P.cream, ...o });
      L([['FIRST', A.t20 + .25], ['·', A.smarter - .1], ['SMARTER', A.smarter + .05], ['THAN', A.than], ['US', A.us]], A.t21 - .05);
      L([['ONLY', A.t21], ['THEN', A.then], ['·', A.jobs - .1], ['JOBS', A.jobs + .05]], A.t22 - .05);
      L([['NOT', A.t22], ['THE', A.the], ['OTHER', A.other], ['WAY', A.way], ['AROUND', A.around]], A.t23 - .1);
      L([['NOT', A.t24], ['FOREVER', A.forever + .1]], A.e24 + .35);
      L([['NOT', A.isnt], ['THE', A.the1], ['FIRST', A.first], ['PAGE', A.page], ['TO', A.to], ['TURN', A.turn]], A.t26 + .1);
      L([['PEOPLE', A.people], ['COULD', A.could], ['SLOW', A.slow], ['IT', A.cal], ['DOWN', A.down]], A.t27 + .1);
      L([['HOW', A.how], ['FILMS', A.films], ['LIKE', A.like], ['THIS', A.this], ['ARE', A.are], ['MADE', A.made]], A.t33 - .15);
    },
  };
}
// 3.20–3.22: the slots (dashed → gold on the snap), card A in slot 1, card B drops into slot 2, the reverse order as a struck ghost
function slotsGfx(ctx, t, A) {
  const fade = 1 - so(t, A.t25 + .05, .8); if (fade <= 0) return;
  const { w, h } = S5_W;
  ctx.save(); ctx.globalAlpha *= fade;
  [S5_W.s1, S5_W.s2].forEach(([x, y], i) => {
    const tk = i ? A.jobs : A.smarter, snap = so(t, tk - .06, .25), pulse = Math.exp(-(((t - tk - .05) / .22) ** 2));
    if (snap < 1) { ctx.save(); ctx.globalAlpha *= 1 - snap; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 8; ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 8); ctx.stroke(); ctx.restore(); }
    if (snap > 0) { ctx.save(); ctx.globalAlpha *= snap; ctx.strokeStyle = rgba(GOLD.mark, .85); ctx.lineWidth = 3; ctx.shadowColor = K.shc(ctx, GOLD.mark, .5); ctx.shadowBlur = 12; ctx.beginPath(); ctx.roundRect(x - w / 2 - 9, y - h / 2 - 9, w + 18, h + 18, 13); ctx.stroke(); ctx.restore(); }
    if (pulse > .02) glow(ctx, x, y, w, .3 * pulse, GOLD.lit);
    cap(ctx, t, i ? '2ND' : '1ST', x, y + h / 2 + 40, -9, Infinity, { size: 20, align: 'center', col: mixHex(INK.sub, GOLD.lit, snap) });
  });
  const ya = S5_W.s1[1] + K.swing(t, A.smarter - .08, 6, 2.4, 6);
  flipCard(ctx, t, S5_W.s1[0], ya, w, h, 1, Math.sin(t * .6) * .004, cardFaceA);
  const d = ei(t, A.jobs - .42, .42), hov = S5_W.s2[1] - 140 + Math.sin(t * .8 + 2) * 3;
  flipCard(ctx, t, S5_W.s2[0], lerp(hov, S5_W.s2[1], d) + K.swing(t, A.jobs, 7, 2.6, 6), w, h, 1, lerp(Math.sin(t * .6 + 1) * .006, 0, d), cardFaceB);
  // the reverse order as a steel ghost below: the copies cross on the way down (B to 1ST, A to 2ND), then a gold strike
  const g = so(t, A.t22 - .1, .45) * (1 - so(t, A.t23 + .05, .5)), gm = qo(t, A.t22 - .1, .75);
  if (g > 0) {
    ctx.save(); ctx.globalAlpha *= g; const gy = lerp(S5_W.s1[1], GY, gm), arc = Math.sin(Math.PI * gm) * 28;
    card(ctx, lerp(S5_W.s2[0], S5_W.s1[0], gm), gy + arc, w, h, { style: 'dashed', t, face: (cc, ww, hh) => cardFaceB(cc, ww, hh, STEEL.lit) });
    card(ctx, lerp(S5_W.s1[0], S5_W.s2[0], gm), gy - arc, w, h, { style: 'dashed', t, face: (cc, ww, hh) => cardFaceA(cc, ww, hh, STEEL.lit) });
    K.strike(ctx, S5_W.s1[0] - w / 2 - 24, GY + 6, S5_W.s2[0] + w / 2 + 24, sp(t, A.around - .12, .45), { w: 6, tilt: -12 });
    ctx.restore();
  }
  ctx.restore();
}
// a paper tag on a string that turns over as a whole (front → back)
function flipTag(ctx, x, y, len, ang, front, back, fl, o = {}) {
  const size = o.size ?? 22, tw = Math.max(K.capsW(front, size, .14), K.capsW(back, size, .14)) + 46, th = size * 2.2, k = Math.cos(Math.PI * clamp(fl));
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.rotate(ang);
  ctx.strokeStyle = rgba(PAPER.edge, .85); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, len + 6); ctx.stroke();
  ctx.translate(0, len + th / 2); ctx.scale(Math.max(.03, Math.abs(k)), 1);
  card(ctx, 0, 0, tw, th, { r: 7, thick: .6, face: (cc, ww, hh) => { cc.fillStyle = PAPER.edge; cc.beginPath(); cc.arc(ww / 2, 8, 3.5, 0, 7); cc.fill(); T(cc, k >= 0 ? front : back, ww / 2, hh / 2 + size * .38 + 3, { size, weight: 600, col: PAPER.ink, align: 'center', spacing: .14 }); } });
  ctx.restore(); return { w: tw, h: th };
}
// 3.23–3.24: YOUR JOB · SAFE? drops from slot 2 and swings; on "forever" it turns over: FOREVER, struck in gold
function tagGfx(ctx, t, A) {
  const td = eo(t, A.t23 - .08, .55), m = so(t, A.t25 + .05, .7), a = clamp(td * 3) * (1 - m); if (a <= 0) return;
  const [x, y] = TAG, len = 64 * td, ang = (K.swing(t, A.t23 - .08, .5, .8, 1.5) + K.swing(t, A.forever - .15, .2, .9, 1.8)) * (1 - m);
  const g = flipTag(ctx, x, y, len, ang, 'YOUR JOB · SAFE?', 'FOREVER', so(t, A.forever - .22, .4), { a, size: 22 });
  const su = sp(t, A.forever + .25, .45);
  if (su > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang); const fw = K.capsW('FOREVER', 22, .14); K.strike(ctx, -fw / 2 - 12, len + g.h / 2 + 2, fw / 2 + 12, su, { w: 5, tilt: -5 }); ctx.restore(); }
}
const yourJobFace = (ctx, w, h) => {
  ctx.fillStyle = rgba(GOLD.base, .9); ctx.fillRect(0, 0, w, h * .1);
  T(ctx, 'YOUR', w / 2, h * .36, { size: h * .13, weight: 600, col: PAPER.ink, align: 'center', spacing: .12 });
  T(ctx, 'JOB', w / 2, h * .53, { size: h * .13, weight: 600, col: PAPER.ink, align: 'center', spacing: .12 });
  K.ic(ctx, 'desk', w / 2, h * .78, h * .26, { ink: PAPER.ink });
};
// 3.25: the tag becomes the last page (YOUR JOB) of his fast timeline; cyan pages deal out leftwards and turn in order
function rowGfx(ctx, t, A) {
  if (t < A.t25 - .1) return;
  const m = so(t, A.t25 + .05, .7), pa = m * (1 - so(t, A.t27 + .1, .6)), fade = 1 - so(t, A.t26 + .1, .8), padIn = so(t, A.t26 + .3, .45);
  const tl = so(t, A.t25 + .1, 1.2), yL = ROWY + 112;
  if (tl > 0 && fade > 0) {   // the timeline: solid where the pages stand, dashed in the long gap before YOUR JOB
    ctx.save(); ctx.globalAlpha *= fade; ctx.beginPath(); ctx.rect(lerp(1420, 220, tl), yL - 20, 1300, 40); ctx.clip();
    ctx.strokeStyle = rgba(CYAN.body, .75); ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(250, yL); ctx.lineTo(1010, yL); ctx.moveTo(1290, yL); ctx.lineTo(1400, yL); ctx.stroke();
    ctx.setLineDash([8, 12]); ctx.lineDashOffset = t * 6; ctx.beginPath(); ctx.moveTo(1030, yL); ctx.lineTo(1275, yL); ctx.stroke(); ctx.setLineDash([]);
    PX.concat([1330]).forEach((x) => { ctx.fillStyle = rgba(CYAN.core, .8); ctx.fillRect(x - 1.5, yL - 9, 3, 18); });
    ctx.restore();
    cap(ctx, t, 'HIS FAST TIMELINE', 250, yL + 42, A.timeline + .1, A.t26 + .5, { size: 18, col: CYAN.body });
  }
  for (let i = 0; i < 5; i++) {
    const d = co(t, A.t25 + .2 + (4 - i) * .1, .85); if (d <= 0) continue;
    const g = qo(t, A.t26 - .1 + i * .07, .75), x0 = lerp(1330, PX[i], d), y0 = ROWY + Math.sin(t * .7 + i) * 2;
    K.lightCalendar(ctx, lerp(x0, PAD[0], g), lerp(y0, PAD[1], g), t, { w: lerp(PW, PADW, g), flips: sp(t, A.timeline - .05 + i * .32, .5), a: clamp(d * 2) * (1 - padIn) });
  }
  cap(ctx, t, 'A.I. RESEARCH', PX[0], ROWY - PW * .6 - 26, A.timeline - .15, A.t26 - .05, { size: 20, align: 'center', col: CYAN.core });
  if (pa > 0) card(ctx, 1330, lerp(TAG[1] + 64 + 24, ROWY, m), lerp(260, 130, m), lerp(48, 170, m), { a: pa, thick: 1.4, rot: Math.sin(t * .5) * .006, face: yourJobFace });
}
// 3.26: the pad flips by itself; your gold hand comes in and rests on it: the flipping slows, the pace drops 10× → 3×
function padGfx(ctx, t, A) {
  const a = so(t, A.t26 + .25, .5) * (1 - so(t, A.t27 + .45, .8)); if (a <= 0) return;
  K.lightCalendar(ctx, PAD[0], PAD[1], t, { w: PADW, flips: flipInt(t, A.t26 + .3, A.could, 7, 1.4, .75), a });
  const pace = Math.round(lerp(10, 3, so(t, A.could, A.down - A.could + .25)));
  T(ctx, pace + '×', PAD[0], PAD[1] + PADW * .6 + 62, { size: 58, serif: true, col: CYAN.core, align: 'center', a });
  const hi = co(t, A.people - .4, .65), lift = so(t, A.t27 - .1, .55);
  if (hi > 0) { const press = 5 * Math.exp(-(((t - A.could) / .12) ** 2));
    K.hand(ctx, lerp(1120, PAD[0] + 92, hi), lerp(640, PAD[1] + 30, hi) + press - lift * 70, Math.PI + .42 + .1 * (1 - hi), 92, t, { a: clamp(hi * 3) * (1 - lift) * a }); }
}
// 3.27: the hand's light flies up and becomes the gold quote mark; WE HAVE A SHOT rises word by word; the full stop is gold
function quoteGfx(ctx, t, A) {
  const size = 92, words = [['WE', A.we], ['HAVE', A.have], ['A', A.a], ['SHOT', A.shot]];
  const ws = words.map(([w]) => K.measure(w, size, true)), gap = K.measure(' ', size, true), tot = ws.reduce((p, q) => p + q, 0) + gap * 3, x0 = 760 - tot / 2;
  const dot = [x0 + tot + 16, QY - 9];
  if (t < A.t27 - .3) return dot;
  const out = so(t, A.t28 + .4, .8), qm = co(t, A.t27 - .1, .75);
  const mx = lerp(PAD[0] + 60, x0 - 52, qm), my = lerp(PAD[1] - 10, QY - 18, qm) - Math.sin(Math.PI * qm) * 70;
  ctx.save(); ctx.globalAlpha *= 1 - out; ctx.translate(0, out * 50);
  glow(ctx, mx, my - 20, lerp(120, 70, qm), .35 * (1 - qm) + .12, GOLD.lit);
  T(ctx, '“', mx, my + lerp(20, size * .62, qm), { size: lerp(70, size * 1.7, qm), serif: true, col: GOLD.lit, align: 'center', a: clamp(qm * 2.5) });
  K.spoken(ctx, t, words, x0, QY, Infinity, { serif: true, size, col: P.cream });
  cap(ctx, t, 'DANIEL KOKOTAJLO', x0 + 4, QY + 62, A.shot + .25, Infinity, { size: 24, col: INK.sub });
  ctx.restore();
  return dot;
}
// 3.28–3.33: the full stop rises and opens into the channel's gold ring · pulse · SUBSCRIBE → SUBSCRIBED · three frames (sketch → flat →
// grain) slide out of the button · SOON · the pinned comment card, which then falls into your phone
function channelGfx(ctx, t, A, dot) {
  if (t < A.shot + .05) return;
  const all = 1 - so(t, A.e33 - .3, .55);
  const lift = qo(t, A.t28 + .15, 1.15), open = co(t, A.betting - .05, 1.0), shr = so(t, A.t31 - .25, .9);
  const rd = lerp(9, 20, lift), R0 = lerp(RING.r, 56, shr);
  const rx = lerp(dot[0], RING.x, lift), ry = lerp(lerp(dot[1], RING.y, lift) - Math.sin(Math.PI * lift) * 40, RING.y - 80, shr);
  const r = lerp(rd, R0, open), sw = lerp(2 * rd, lerp(11, 7, shr), open);
  ctx.save(); ctx.globalAlpha *= so(t, A.shot + .05, .25) * all;
  glow(ctx, rx, ry, Math.max(60, r * 2.1), .32 * (.4 + .6 * open), GOLD.base);
  for (let k = 0; k < 2; k++) { const p = sp(t, A.t29 - .05 + k * .42, 1.0); if (p <= 0 || p >= 1) continue;   // 3.29: the ring pulses outward
    ctx.save(); ctx.globalAlpha *= (1 - p) * .7; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4 * (1 - p) + 1; ctx.beginPath(); ctx.arc(rx, ry, r + 150 * eo(p, 0, 1), 0, 7); ctx.stroke(); ctx.restore(); }
  const beat = 1 + .035 * Math.exp(-(((t - A.you) / .15) ** 2)) + .02 * Math.sin(t * 2.2) * open;
  if (open < 1) { ctx.save(); ctx.globalAlpha *= 1 - open; ctx.fillStyle = K.rad(ctx, rx - rd * .3, ry - rd * .3, rd * 1.5, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.arc(rx, ry, rd * (1 + open), 0, 7); ctx.fill(); ctx.restore(); }
  if (open > 0) { ctx.save(); ctx.globalAlpha *= clamp(open * 3); ctx.strokeStyle = K.lin(ctx, rx - r, ry - r, rx + r, ry + r, [[0, GOLD.core], [.45, GOLD.lit], [1, GOLD.base]]); ctx.lineWidth = sw;
    ctx.shadowColor = K.shc(ctx, GOLD.mark, .55); ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(rx, ry, Math.max(1, (r - sw / 2) * beat), 0, 7); ctx.stroke(); ctx.restore(); }
  // the words under the ring (3.28), replaced by the question (3.29); YOU in gold
  const ly = RING.y + RING.r + 96;
  ser(ctx, t, 'SUPERINTELLIGENCE', RING.x, ly, 64, A.sup - .05, A.t29 - .05, { align: 'center' });
  K.spoken(ctx, t, [['GOOD', A.good], ['NEWS', A.news], ['FOR', A.for], ['EVERYONE', A.every]], RING.x, ly + 56, A.t29 - .05, { size: 30, align: 'center', col: P.cream });
  const wq = [['WILL', A.t29 + .05], ['YOU', A.you], ['TAKE', A.take], ['IT', A.it], ['WITH', A.with], ['US?', A.with + .17]], qx = RING.x - (wq.reduce((p, [w]) => p + K.capsW(w, 34, .16), 0) + 34 * .55 * 5) / 2;
  let xx = qx; wq.forEach(([w, tw]) => { cap(ctx, t, w, xx, ly + 20, tw - .06, A.t30 - .3, { size: 34, gold: w === 'YOU' }); xx += K.capsW(w, 34, .16) + 34 * .55; });
  // 3.30: the button grows out of the ring's bottom; the click lands on the word; SUBSCRIBE → SUBSCRIBED (gold)
  const bu = co(t, A.t30 - .45, .5), by = lerp(lerp(ry + r, RING.y + RING.r + 120, bu), -20, shr), click = A.t30 + .25, done = so(t, click, .2);
  if (bu > 0) {
    const bw = lerp(40, 340, bu), bh = lerp(16, 78, bu), press = 1 - .06 * Math.exp(-(((t - click) / .08) ** 2));
    ctx.save(); ctx.translate(RING.x, by); ctx.scale(press, press);
    ctx.fillStyle = done > 0 ? K.lin(ctx, 0, -bh / 2, 0, bh / 2, [[0, mixHex(P.night0, GOLD.lit, done)], [1, mixHex(P.night0, GOLD.base, done)]]) : rgba(P.night0, .75);
    ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 2.5; ctx.stroke();
    const rp = sp(t, click, .6); if (rp > 0 && rp < 1) { ctx.save(); ctx.globalAlpha *= (1 - rp) * .6; ctx.strokeStyle = GOLD.core; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-bw / 2 - 30 * rp, -bh / 2 - 30 * rp, bw + 60 * rp, bh + 60 * rp, bh / 2 + 30 * rp); ctx.stroke(); ctx.restore(); }
    ctx.globalAlpha *= clamp(bu * 2 - .6);
    T(ctx, 'SUBSCRIBE', 0, 10, { size: 26, weight: 600, col: P.cream, align: 'center', spacing: .16, a: 1 - done });
    if (done > 0) { T(ctx, 'SUBSCRIBED', 12, 10, { size: 26, weight: 600, col: GOLD.deep, align: 'center', spacing: .16, a: done }); K.tick(ctx, -bw / 2 + 40, 0, 13, sp(t, click + .1, .3), GOLD.deep, 4); }
    ctx.restore();
  }
  // 3.31: three frames slide out of the button: a calendar page as pencil sketch → flat colour → finished grain; 3.32 SOON hangs on the last
  for (let i = 0; i < 3; i++) {
    const u = co(t, A.t31 - .05 + i * .16, .8); if (u <= 0) continue;
    const x = lerp(RING.x, FX[i], u), y = lerp(by, FY, u) + Math.sin(t * .8 + i) * 2, sc = lerp(.3, 1, u);
    card(ctx, x, y, FW * sc, FH * sc, { style: 'dark', thick: .8, rot: (1 - u) * (i - 1) * .1, face: (cc, w, h) => framePage(cc, w, h, i, t) });
    if (i === 2) { const td = eo(t, A.soon - .4, .45); if (td > 0) flipTag(ctx, x + FW * .38, y - FH / 2 + 4, 34 * td, K.swing(t, A.soon - .4, .45, .9, 1.7), 'SOON', 'SOON', 0, { size: 20, a: clamp(td * 3) }); }
  }
  ctx.restore();
  // 3.33: the comment card slides out from under the frames; a gold pin drops on "pinned"; then it falls into your phone
  const cu = co(t, A.t33 - .12, .75); if (cu <= 0) return;
  const k = sineIO(sp(t, A.e33 - .3, A.end - A.e33 - .1)), [px, py] = K.BED.phone;
  const x = lerp(RING.x, px, k), y = lerp(lerp(FY, CY, cu), py - 6, k) - Math.sin(Math.PI * k) * 80, sc = lerp(1, .07, k);
  card(ctx, x, y, 600 * sc, 112 * sc, { thick: 1.2 * (1 - k), rot: lerp(0, -.09, k), a: clamp(cu * 2) * (1 - sp(k, .8, .2)), face: commentFace });
  pin(ctx, x - 600 * sc * .44, y - 112 * sc * .5 + 8 * sc, sp(t, A.pinned - .3, .45) * (1 - sp(k, .6, .3)), { s: 1.3 * sc });
}
const commentFace = (ctx, w, h) => {
  ctx.strokeStyle = GOLD.base; ctx.lineWidth = h * .05; ctx.beginPath(); ctx.arc(h * .5, h * .5, h * .2, 0, 7); ctx.stroke();
  T(ctx, 'WAITLIST', h * .95, h * .44, { size: h * .24, weight: 600, col: PAPER.ink, spacing: .14 });
  T(ctx, 'PINNED COMMENT', h * .95, h * .74, { size: h * .14, weight: 600, col: mixHex(PAPER.ink, PAPER.edge, .4), spacing: .16 });
  ctx.fillStyle = rgba(PAPER.ink, .18); ctx.fillRect(w * .58, h * .34, w * .34, 4); ctx.fillRect(w * .58, h * .56, w * .26, 4);
};
// the three frames: one calendar page in three states (how a scene is made)
function framePage(ctx, w, h, i, t) {
  const px = w * .3, py = h * .12, pw = w * .4, ph = h * .76;
  if (i === 0) {   // pencil sketch
    ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.moveTo(px + k * 1.5, py + 2); ctx.lineTo(px + pw, py - k); ctx.lineTo(px + pw + k, py + ph); ctx.lineTo(px - k, py + ph + k); ctx.closePath(); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(px + 4, py + ph * .25); ctx.lineTo(px + pw - 4, py + ph * .24); ctx.stroke();
    for (let r = 0; r < 3; r++) { ctx.beginPath(); ctx.moveTo(px + 8, py + ph * (.45 + r * .16)); ctx.lineTo(px + pw * (.7 + .1 * (r % 2)), py + ph * (.45 + r * .16) + 1); ctx.stroke(); }
    return;
  }
  ctx.fillStyle = i === 1 ? PAPER.body : K.lin(ctx, px, py, px + pw, py + ph, [[0, PAPER.lit], [1, mixHex(PAPER.body, PAPER.edge, .7)]]);
  if (i === 2) glow(ctx, px + pw / 2, py + ph / 2, pw * 1.3, .35, GOLD.lit);
  ctx.fillRect(px, py, pw, ph);
  ctx.fillStyle = i === 1 ? GOLD.base : K.lin(ctx, px, py, px + pw, py, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.fillRect(px, py, pw, ph * .22);
  ctx.fillStyle = rgba(PAPER.ink, .5); for (let r = 0; r < 3; r++) ctx.fillRect(px + pw * .14, py + ph * (.42 + r * .16), pw * (.6 + .12 * (r % 2)), 3);
  if (i === 2) { ctx.fillStyle = rgba(PAPER.ink, .08); for (let k = 0; k < 90; k++) { const gx = px + ((k * 73) % 97) / 97 * pw, gy = py + ((k * 41) % 89) / 89 * ph; ctx.fillRect(gx, gy, 1.5, 1.5); } }
}

export default async function p2_k3(Tm, R) {
  const built = [S1(Tm, R), S2(Tm, R), K.clipShot(Tm, R, 'C2', '3.20', { into: C2_INTO, out: { k: 'pull', lead: .75, dur: 1.4, ease: sineIO, fadeFrom: .45, fadeTo: .95, radius: 12, win: [C2_INTO[0], C2_INTO[1], C2_INTO[2], C2_INTO[2] * 9 / 16] } }), S5(Tm, R)].filter(Boolean);
  const done = new Set(built.map((s) => s.id).concat(['3.02', '3.03', '3.04', '3.05', '3.06', '3.07', '3.09', '3.10', '3.11', '3.12', '3.13', '3.14', '3.15', '3.16', '3.17', '3.18', '3.19',
    '3.21', '3.22', '3.23', '3.24', '3.25', '3.26', '3.27', '3.28', '3.29', '3.30', '3.31', '3.32', '3.33']));
  return [...built, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
