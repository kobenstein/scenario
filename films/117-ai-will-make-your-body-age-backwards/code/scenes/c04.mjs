// Film 117 · c04 · Builder B1 · CH 1 · one town, one street (Dunedin): same birthday, different bodies
// rows 1.01–1.16 · 16 rows · ~0:54.1–1:51.4 (anchor on row ids / s.w(phrase) only)
// STATUS (B1, 23.12.): built. ONE world: a small town at night on ONE ground (GY), the camera (K.camKeys) trucks and pushes inside it.
//   T1 (1.01–1.05) the lab window with the flask (the hook's "?" became its neck) → truck down the street to YOUR house, a window burns →
//      push INTO the window: a fogged ruler without numbers + a grey ◀◀ that won't press (1.03) → the cyan machine scans you head to toe, the
//      ruler gets its numbers, a "?" marker (1.04) → the cake with the number candles 6 0, flames wobble (1.05)
//   T2 (1.06–1.14) pull back out of the window to the whole street: DUNEDIN · NEW ZEALAND, ~1,000 lights fall into the windows; SAME TOWN
//      (the sign lights) · SAME SCHOOLS (the school windows) · SAME SONGS (radio rings run over the street); AGE 38: people step out into a
//      row, a cyan line measures them (kidney · gums), every marker starts on 38 then spreads; under 30 sinks gold, over 60 rises ash;
//      WOW 1.13: the 28 and the 61 step forward, a cake 38 between them; 1.14 a fogged pane slides over the row, the markers are gone
//   T3 (1.15–1.16) truck to the doctor's window in the same street, push in: she looks at you, a "?" (GUESSED); she shrinks into the cyan
//      disc, which sends ONE thin vertical reading line at x 960 (NEEDS SURPRISINGLY LITTLE); the room sinks to night round the line.
// IN : c03's "?" morphs into the flask neck (carrier in c03)  ·  OUT: MR1 hard cut (if mid-roll 1 sits after 1.16) or a cut on the same
//   picture (night + the line): either way c05 2.01 starts on the vertical cyan line at x 960, which becomes the tube.
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   1.01  M N      That sounds like a question for a laboratory.
//         > Träger: das Fragezeichen wird zum Hals eines Glaskolbens im Fenster eines Labors bei Nacht (Kapitel-Welt 1: eine Straße, ein Boden)
//   1.02  M B      The answer starts somewhere much closer to home.
//         > Kamera fährt die Straße hinunter zu deinem Haus, ein Fenster brennt; CLOSER TO HOME
//   1.03  E N      You can't turn back a clock you can't read.
//         > im Fenster ein Alters-Lineal ohne Zahlen, beschlagen, daneben eine kleine Rückspul-Taste ◀◀ grau, sie lässt sich nicht drücken; CAN'T REWIND WHAT YOU CAN'T READ
//   1.04  M N      So before anything in you can be rewound, a machine has to work out how old you really are
//         > eine Maschinenscheibe (Cyan) tastet deine Silhouette ab (Cyan-Linie von Kopf bis Fuß), das Lineal bekommt Zahlen; HOW OLD ARE YOU REALLY?
//   1.05  M N      And the first thing it discovers is that the number on your birthday cake may be the least
//         > Geburtstagstorte mit Zahlenkerzen 6 0, die Flammen wackeln, Label LEAST HONEST NUMBER?
//   1.06  M N      In a small city in New Zealand, researchers have followed about a thousand people since th
//         > die kleine Stadt bei Nacht (ein Boden, eine Häuserzeile, Hügel), Stempel DUNEDIN · NEW ZEALAND; 1.000 Lichtpunkte fallen in die Fenster: ≈ 1,000 PEOPLE · FOLLOWED SINCE BIRTH
//   1.07  M B      Same town.
//         > das Ortsschild der Stadt leuchtet auf: SAME TOWN
//   1.08  M B      Same schools.
//         > eine Schule in der Häuserzeile, ihre Fenster leuchten: SAME SCHOOLS
//   1.09  M B      Same songs on the radio.
//         > ein Radio im Fenster, feine Schallbögen laufen durch alle Fenster der Straße: SAME SONGS
//   1.10  M N      At thirty-eight, nearly every one of them was measured, from their kidneys to their gums.
//         > Stempel rollt auf AGE 38; aus den Fenstern treten kleine Figuren in eine Reihe unter dem Himmel; eine Messlinie läuft über sie von Niere bis Zahnfleisch (zwei Icons): MEASURED · KIDNEYS TO GUMS
//   1.11  M B      Some of those bodies read under thirty.
//         > über einigen Figuren sinken goldene Marker unter die Linie 30: UNDER 30
//   1.12  M B      Some read over sixty.
//         > über anderen steigen fahle Marker über die Linie 60: OVER 60
//   1.13  E N *    People who could have shared a birthday party, living a generation apart.
//         > zwei Figuren treten nach vorn, zwischen ihnen eine Torte mit 38; ihre Marker 28 und 61: A GENERATION APART (Wow Kapitel 1)
//   1.14  M B      For most of history, nobody could see that gap from the outside.
//         > eine beschlagene Scheibe schiebt sich vor die Reihe, die Marker verschwinden von außen: NOBODY COULD SEE IT
//   1.15  S N      A doctor looked at you and guessed.
//         > Arztzimmer in derselben Straße: eine Ärztin (Figur, kein Gesicht) sieht dich über den Tisch an, über ihr ein Fragezeichen: GUESSED
//   1.16  E N MR   Now a machine looks, and it needs surprisingly little.
//         > die Ärztin wird zur Cyan-Maschinenscheibe, die nur eine schmale senkrechte Leselinie aussendet: NEEDS SURPRISINGLY LITTLE (MR: die senkrechte Linie reimt auf das Röhrchen in 2.01)
import * as K from '../lib/f117_kit.mjs';
import { QF } from './c03.mjs';   // the "?" of H.18 = the flask (motion critic 24.12.: bigger, left of the mirror frame)
const { P, W, H, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, GOLD, AMBER, CY, ASH, QFLASK, camKeys, withCam, camPt } = K;
const GY = 820;   // the one ground of the town
// the street (world x): [x, w, h, kind]; windows are a grid; kinds: lab · house · you · radio · school · doc
const STREET = [[700, 520, 470, 'lab'], [1330, 250, 300, 'house'], [1640, 240, 350, 'house'], [2050, 300, 330, 'you'], [2440, 230, 290, 'house'], [2720, 260, 310, 'radio'],
  [3050, 600, 260, 'school'], [3900, 250, 320, 'house'], [4200, 380, 360, 'doc'], [4650, 260, 300, 'house'], [4980, 230, 280, 'house'], [5280, 260, 330, 'house'], [-60, 300, 300, 'house'], [330, 260, 340, 'house']];
const LABWIN = [758, 352, 236, 250], YOURWIN = [2160, 560, 120, 100], DOCWIN = [4300, 560, 160, 120], SIGN = [3760, GY];
// all windows of the street (for the 1,000 lights): [x, y, w, h, building index]
const WINS = []; STREET.forEach(([x, w, h, kind], bi) => { if (kind === 'lab' || kind === 'you' || kind === 'doc') return; const cols = kind === 'school' ? 8 : 2, rows = kind === 'school' ? 2 : 2;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const ww = kind === 'school' ? 44 : 50, gx = (w - cols * ww) / (cols + 1); WINS.push([x + gx + c * (ww + gx), GY - h + 60 + r * (kind === 'school' ? 96 : 110), ww, kind === 'school' ? 58 : 66, bi, kind]); } });
WINS.push([...YOURWIN, 3, 'you'], [...DOCWIN, 8, 'doc']);
function hills(ctx, t, c) {   // two far ridges with parallax (drawn in screen space from the camera)
  for (const [par, y0, amp, col, f] of [[.18, 610, 60, '#0c1650', .0016], [.4, 680, 45, '#0b1446', .0024]]) {
    const ox = c.cx * par, z = Math.pow(c.z, .5); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-50, H + 50);
    for (let x = -50; x <= W + 50; x += 20) { const wx = (x - c.sx) / z + ox; ctx.lineTo(x, c.sy + (y0 - c.cy) * z + Math.sin(wx * f) * amp + Math.sin(wx * f * 2.7 + 1) * amp * .4); }
    ctx.lineTo(W + 50, H + 50); ctx.closePath(); ctx.fill();
  }
}
function building(ctx, t, [x, w, h, kind], winLit, o = {}) {
  const top = GY - h;
  ctx.fillStyle = K.lin(ctx, x, top, x + w, GY, [[0, '#1a2566'], [1, '#111a4e']]); ctx.fillRect(x, top, w, h);
  ctx.fillStyle = rgba('#05081e', .35); ctx.fillRect(x + w - 14, top, 14, h);
  if (kind === 'house' || kind === 'you' || kind === 'radio') { ctx.fillStyle = '#0e1544'; ctx.beginPath(); ctx.moveTo(x - 14, top + 2); ctx.lineTo(x + w / 2, top - w * .32); ctx.lineTo(x + w + 14, top + 2); ctx.closePath(); ctx.fill(); ctx.strokeStyle = rgba('#8fa3e0', .18); ctx.lineWidth = 2; ctx.stroke(); }
  else { ctx.fillStyle = '#0e1544'; ctx.fillRect(x - 8, top - 14, w + 16, 16); }
  ctx.fillStyle = '#0a1035'; ctx.fillRect(x + w * .72, GY - 92, 40, 92);   // door
}
function windowAt(ctx, t, [x, y, w, h], lit, o = {}) {
  ctx.fillStyle = '#0a1035'; ctx.fillRect(x, y, w, h);
  if (lit > 0) { ctx.fillStyle = rgba(o.col || AMBER.lit, .85 * lit); ctx.fillRect(x, y, w, h); K.halo(ctx, x + w / 2, y + h / 2, Math.max(w, h) * 1.1, .35 * lit, o.col || AMBER.base, AMBER.core); }
  ctx.strokeStyle = '#1e2a70'; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h); if (o.cross !== false) { ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke(); }
}
// the whole street in world space; o.win(i) → lit 0..1 for WINS[i]; o.after(ctx) more world drawing
function town(ctx, t, c, o = {}) {
  K.night(ctx, t, { glow: [960, 380, 1100, .38], stars: 90, seed: 41 }); hills(ctx, t, c);
  withCam(ctx, c, () => {
    ctx.fillStyle = K.lin(ctx, 0, GY, 0, GY + 500, [[0, '#121b52'], [1, '#070b26']]); ctx.fillRect(-2000, GY, 9000, 1200);   // the one ground
    ctx.fillStyle = rgba(AMBER.lit, .08); ctx.fillRect(-2000, GY, 9000, 3);
    STREET.forEach((b) => building(ctx, t, b));
    WINS.forEach((wn, i) => windowAt(ctx, t, wn, o.win ? o.win(i) : 0, { cross: wn[5] !== 'school' }));
    // the lab: its big window with the flask, and a caption plate
    windowAt(ctx, t, LABWIN, .18, { col: CY.base, cross: false });
    // the town sign
    const sg = o.sign ?? 0; ctx.fillStyle = '#2a3474'; ctx.fillRect(SIGN[0] - 4, GY - 150, 8, 150); ctx.fillStyle = K.mixHex('#1d2866', '#f6dc96', sg); ctx.beginPath(); ctx.roundRect(SIGN[0] - 90, GY - 210, 180, 64, 8); ctx.fill();
    if (sg > 0) K.halo(ctx, SIGN[0], GY - 178, 160, .5 * sg, GOLD.base, GOLD.core);
    K.T(ctx, 'DUNEDIN', SIGN[0], GY - 168, { size: 24, weight: 700, col: K.mixHex('#8fa3e0', '#1b2a66', sg), align: 'center', spacing: .16 });
    // the doctor's plaque
    const pl = clamp((2.4 - c.z) / 1.2); if (pl > 0) { ctx.save(); ctx.globalAlpha *= pl; ctx.fillStyle = '#22306e'; ctx.fillRect(4430, GY - 150, 90, 30); K.T(ctx, 'DOCTOR', 4475, GY - 129, { size: 15, weight: 700, col: '#8fa3e0', align: 'center', spacing: .16 }); ctx.restore(); }
    if (o.after) o.after(ctx);
  });
}
// ---- interiors (window-local units 0..1000 × 0..(1000·h/w)), drawn into a window rect of the world
function inWindow(ctx, rect, fn) { const [x, y, w] = rect, k = w / 1000; ctx.save(); ctx.beginPath(); ctx.rect(rect[0], rect[1], rect[2], rect[3]); ctx.clip(); ctx.translate(x, y); ctx.scale(k, k); fn(ctx); ctx.restore(); }
function room(ctx, t, hh, warm = 1) { ctx.fillStyle = K.lin(ctx, 0, 0, 0, hh, [[0, K.mixHex('#2a1d3a', '#3a2440', warm)], [.75, K.mixHex('#3a2a4a', '#6a3a2a', warm * .8)], [1, '#1a1030']]); ctx.fillRect(-50, -50, 1100, hh + 100);
  ctx.fillStyle = K.rad(ctx, 500, 120, 700, [[0, rgba(AMBER.lit, .28 * warm)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(-50, -50, 1100, hh + 100);
  ctx.fillStyle = rgba('#05030f', .45); ctx.fillRect(-50, hh * .86, 1100, hh); }
function numberCandle(ctx, t, ch, x, y, s, seed) {   // a number candle (6 / 0) with a wobbling flame
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = K.mixHex(GOLD.lit, '#fff6d6', .4); ctx.font = `${s}px "Instrument Serif"`; ctx.textAlign = 'center'; ctx.fillText(ch, 0, 0);
  const fl = 1 + .12 * Math.sin(t * 9 + seed) + .06 * Math.sin(t * 23 + seed * 2), sw = .12 * Math.sin(t * 5 + seed);
  ctx.translate(0, -s * .78); ctx.rotate(sw); K.halo(ctx, 0, -s * .1, s * .5, .6, AMBER.base, AMBER.core);
  ctx.fillStyle = AMBER.lit; ctx.beginPath(); ctx.moveTo(0, -s * .32 * fl); ctx.quadraticCurveTo(s * .1, -s * .08, 0, 0); ctx.quadraticCurveTo(-s * .1, -s * .08, 0, -s * .32 * fl); ctx.fill(); ctx.restore();
}
function cake(ctx, t, x, y, w, label, u = 1) {   // a cake on its plate (x centre, y bottom) with number candles
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - expoOut(u)) * 30); const h = w * .42;
  ctx.fillStyle = rgba('#e8ecff', .25); ctx.beginPath(); ctx.ellipse(0, 0, w * .62, w * .08, 0, 0, 7); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -w / 2, 0, w / 2, 0, [[0, '#c98a5a'], [.5, '#e6b07a'], [1, '#a8683e']]); ctx.fillRect(-w / 2, -h, w, h);
  ctx.fillStyle = '#f3ead6'; ctx.beginPath(); ctx.ellipse(0, -h, w / 2, w * .1, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#f3ead6'; for (let i = 0; i < 7; i++) { const xx = -w / 2 + (i + .5) * w / 7; ctx.beginPath(); ctx.ellipse(xx, -h + w * .03, w * .045, w * .07, 0, 0, Math.PI); ctx.fill(); }
  const chs = String(label).split(''); chs.forEach((ch, i) => numberCandle(ctx, t, ch, (i - (chs.length - 1) / 2) * w * .32, -h - w * .02, w * .42, i * 3 + x));
  ctx.restore();
}
function toothIcon(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = .07; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-.3, -.3); ctx.bezierCurveTo(-.4, -.45, -.1, -.45, 0, -.35); ctx.bezierCurveTo(.1, -.45, .4, -.45, .3, -.3); ctx.bezierCurveTo(.3, 0, .2, .2, .17, .4); ctx.lineTo(.08, .4); ctx.lineTo(0, .1); ctx.lineTo(-.08, .4); ctx.lineTo(-.17, .4); ctx.bezierCurveTo(-.2, .2, -.3, 0, -.3, -.3); ctx.stroke(); ctx.restore(); }
function rewindMini(ctx, x, y, s, col) { ctx.fillStyle = col; for (const dx of [0, s * .55]) { ctx.beginPath(); ctx.moveTo(x - s * .5 + dx, y); ctx.lineTo(x + dx, y - s * .4); ctx.lineTo(x + dx, y + s * .4); ctx.closePath(); ctx.fill(); } }

export default async function c04(Tm, R) {
  const r = (id) => R[id];
  const MRi = (line) => { const i = (Tm.midrolls || []).findIndex((m) => m.line === line); return i < 0 ? 0 : i + 1; };
  // ================================================================ T1 the lab → your house → inside your window (1.01–1.05)
  const zW = 900 / YOURWIN[2], wc = [YOURWIN[0] + YOURWIN[2] / 2, YOURWIN[1] + YOURWIN[3] / 2];
  const cam1 = camKeys([[r('1.01') - 1, 1, 960, 540, 960, 540], [r('1.02') - .1, 1.04, 960, 540, 960, 540], [r('1.02') + 2.3, .9, 2200, 600, 1240, 560],
    [r('1.03') - .15, .92, 2200, 600, 1240, 560], [r('1.03') + 1.3, zW, wc[0], wc[1], 1250, 470], [r('1.06'), zW * 1.06, wc[0], wc[1], 1250, 470]]);
  const ROOMH = 1000 * YOURWIN[3] / YOURWIN[2];
  // your room behind the window (T1 builds it, T2 keeps drawing it while the camera pulls out: no pop at the seam 1.06)
  const GW = (fence) => (ph, nth, fb) => { try { return Tm.G(ph, nth, fence); } catch { return fb; } };
  const w1 = GW(r('1.01') - 1.5), w2 = GW(r('1.06') - 1.5);
  const yourRoom = (w, t) => {
    const t3 = r('1.03'), tMach = w1('a machine', 0, r('1.04') + 2.6), tCake = w1('birthday cake', 0, r('1.05') + 3.2);
          room(w, t, ROOMH, 1);
          // the ruler: fogged and without numbers (1.03), numbers come with the scan (1.04)
          const scan = span(t, tMach + .2, tMach + 2.4), nums = span(t, tMach + 1.6, tMach + 2.6);
          K.ageRuler(w, t, 90, 170, 640, { u: span(t, t3 - .3, t3 + .5), nums: nums > .5, ticks: 10, h: 8, numSize: 26, track: '#e8dcc0', v: nums > 0 ? 38 + 0 : undefined, label: '?', col: CY.lit, labSize: 40, r: 16 * nums });
          if (nums < 1) { w.save(); w.globalAlpha *= (1 - nums) * span(t, t3 - .3, t3 + .6); const rr = K.prng(3); w.fillStyle = rgba('#d8def5', .16); w.beginPath(); w.roundRect(60, 110, 700, 130, 40); w.fill();
            for (let i = 0; i < 16; i++) { const x0 = 70 + rr() * 680, ph = rr() * 6; w.fillStyle = rgba('#e6ecff', .12); w.beginPath(); w.arc(x0 + Math.sin(t * .5 + ph) * 18, 160 + rr() * 40, 26 + rr() * 34, 0, 7); w.fill(); } w.restore(); }
          // the grey rewind button that will not press: it jiggles once and stays grey
          const jig = Math.sin(K.span(t, t3 + .9, t3 + 1.5) * Math.PI * 4) * 6 * (1 - span(t, t3 + .9, t3 + 1.5));
          w.save(); w.translate(jig, 0); w.fillStyle = '#4a4a64'; w.beginPath(); w.roundRect(800, 120, 150, 100, 18); w.fill(); rewindMini(w, 860, 170, 60, ASH.lit); w.restore();
          // you, and the machine that scans you head to toe
          K.du(w, 600, 760, 470, { view: 'front', hood: false, light: -1, back: .2, rim: AMBER.lit });
          const mu = span(t, tMach - .3, tMach + .4); if (mu > 0) { K.ai(w, 860, 330, 40 * expoOut(mu), t, { a: mu, think: scan > 0 && scan < 1 ? 1 : .2 });
            if (scan > 0 && scan < 1) { const yy = lerp(270, 770, sineIO(scan)); K.scanLine(w, 470, yy, 260); w.strokeStyle = rgba(CY.base, .35); w.lineWidth = 2; w.beginPath(); w.moveTo(860, 330); w.lineTo(470, yy); w.moveTo(860, 330); w.lineTo(730, yy); w.stroke(); } }
          // the cake with the number candles 6 0
          const cu = span(t, tCake - .3, tCake + .5); if (cu > 0) { w.fillStyle = '#2a1830'; w.fillRect(160, 690, 300, 20); cake(w, t, 310, 690, 210, '60', cu); }
  };
  const T1 = { id: '1.01', out: { k: 'cut' },
    draw(ctx, t, s) {
      const c = cam1(t), t3 = r('1.03'), t4 = r('1.04'), t5 = r('1.05');
      const tLab = w1('laboratory', 0, r('1.01') + 1.6), tHome = w1('closer to home', 0, r('1.02') + 1.8), tOld = w1('how old', 0, t4 + 4.4), tMach = w1('a machine', 0, t4 + 2.6);
      const tCake = w1('birthday cake', 0, t5 + 3.2), tHon = w1('least honest', 0, t5 + 4.8);
      const yourLit = span(t, tHome - .3, tHome + .5);
      town(ctx, t, c, { win: (i) => (WINS[i][5] === 'you' ? yourLit : .12 + .2 * (i % 3 === 0)), after: (cx) => {
        // the flask in the lab window (drawn here from the morph's end, see c03)
        { const [qx, qy, qs] = QF, mk = span(t, s.a + .35, s.a + 1.5), fall = K.expoIn(span(t, s.a + 1.2, s.a + 1.75)), fill = span(t, s.a + 1.7, s.a + 2.6);
          const cyB = qy - qs * .06;   // bulb centre
          if (fill > 0) { cx.save(); cx.beginPath(); cx.arc(qx, cyB, qs * .34, 0, 7); cx.clip(); const lv = cyB + qs * .34 - qs * .3 * sineIO(fill); cx.fillStyle = K.lin(cx, 0, lv, 0, cyB + qs * .34, [[0, rgba(GOLD.lit, .55)], [1, rgba(GOLD.base, .35)]]); cx.beginPath(); cx.moveTo(qx - qs, lv);
            for (let x = -qs; x <= qs; x += 8) cx.lineTo(qx + x, lv + Math.sin(x * .06 + t * 2.4) * 3); cx.lineTo(qx + qs, cyB + qs); cx.lineTo(qx - qs, cyB + qs); cx.closePath(); cx.fill(); cx.restore(); K.halo(cx, qx, cyB + qs * .2, qs * .6, .35 * fill, GOLD.base, GOLD.core); }
          K.morphLine(cx, K.qmarkPts(qx, qy, qs), K.flaskPts(qx, qy, qs), mk, { w: 10 });
          if (fall < 1) { const dy = lerp(qy + qs * .24, cyB + qs * .26, fall); cx.fillStyle = GOLD.lit; K.halo(cx, qx, dy, 30, .6, GOLD.base, GOLD.core); cx.beginPath(); cx.arc(qx, dy, 9, 0, 7); cx.fill(); } }
        // inside your window
        inWindow(cx, YOURWIN, (w) => yourRoom(w, t));
      } });
      // words, left
      K.say(ctx, t, { a: tLab - .1, b: r('1.02') + .3, big: 'A question', big2: 'for a laboratory?', size: 84, y: 300 });
      K.say(ctx, t, { a: tHome - .05, b: t3 + .1, big: 'Closer to home', size: 84, y: 300 });
      K.say(ctx, t, { a: w1('turn back', 0, t3 + .4), b: tMach - .1, big: "Can't rewind", caps: "WHAT YOU CAN'T READ", y: 470 });
      K.say(ctx, t, { a: tOld - .1, b: tHon - .25, big: 'How old', big2: 'are you really?', size: 84, y: 420 });
      K.say(ctx, t, { a: tHon - .1, b: r('1.06') + .3, big: 'The least', big2: 'honest number', caps: 'ON YOUR BIRTHDAY CAKE', size: 84, y: 420, ca: tHon + .6 });
    } };

  // ================================================================ T2 the whole street (1.06–1.14)
  const AGES = [33, 41, 28, 45, 37, 52, 31, 39, 61, 36, 29, 44, 38, 56, 34, 47, 40, 63], RX0 = 2200, RDX = 76, RY = 1000, RH = 210;
  const ROWX = (i) => RX0 + i * RDX, AY = (a) => 800 - (a - 20) * 8;   // world y of an age above the row
  const young = (a) => a < 30, old = (a) => a > 60;
  const cam2 = camKeys([[r('1.06') - .05, zW * 1.06, wc[0], wc[1], 1250, 470], [r('1.06') + 2.2, .56, 3000, 560, 1080, 600], [r('1.10') - .1, .56, 3000, 560, 1080, 600],
    [r('1.10') + 1.8, .88, 2900, 760, 1330, 560], [r('1.13') - .1, .9, 2900, 760, 1330, 560], [r('1.13') + 1.4, .98, 2900, 820, 1330, 590], [r('1.15'), 1, 2900, 820, 1330, 590]]);
  // T2's world layers as pure functions of t (T3 keeps drawing them while its camera leaves: no pop at the seam 1.15)
  const tThou = w2('thousand', 0, r('1.06') + 3), t7 = r('1.07'), t8 = r('1.08'), t9 = r('1.09'), t10 = r('1.10'), t11 = r('1.11'), t12 = r('1.12'), t13 = r('1.13'), t14 = r('1.14');
  const tMeas = w2('measured', 0, t10 + 2), tKid = w2('kidneys', 0, t10 + 3.6), tGen = w2('generation apart', 0, t13 + 3.4), tNob = w2('nobody', 0, t14 + 1.4);
  const winT2 = (i, t) => { const wn = WINS[i]; const fall = span(t, tThou - .4 + (i % 17) * .05, tThou + .3 + (i % 17) * .05); let v = .1 + .75 * fall;
    if (wn[5] === 'school') v = Math.max(v, span(t, t8 - .1 + (i % 8) * .04, t8 + .3 + (i % 8) * .04)); if (wn[5] === 'you') v = Math.max(v, .9); return v * (1 - .55 * span(t, t10, t10 + 1.5)); };
  const signT2 = (t) => span(t, t7 - .1, t7 + .3) * (1 - span(t, t10, t10 + 1)) + .15;
  const rowLayer = (w, t) => {
    const out = span(t, t10 + .2, t10 + 1.6);   // the people step out

        // ~1,000 lights fall into the windows
        const pf = span(t, tThou - .6, tThou + 2.6); if (pf > 0 && pf < 1) { w.save(); w.globalCompositeOperation = 'lighter'; const rr = K.prng(9);
          for (let k = 0; k < 260; k++) { const wn = WINS[k % (WINS.length - 2)], d = rr() * .55, q = span(pf, d, d + .45); if (q <= 0 || q >= 1) continue; const x = wn[0] + wn[2] * rr(), y0 = -200 - rr() * 300, y = lerp(y0, wn[1] + wn[3] * .5, K.expoIn(q) * .3 + q * .7);
            w.fillStyle = rgba(GOLD.core, .8 * Math.sin(Math.PI * q)); w.beginPath(); w.arc(x, y, 4, 0, 7); w.fill(); } w.restore(); }
        // the radio rings (SAME SONGS): from the radio window over the street
        const rg = span(t, t9 - .1, t9 + 2.2); if (rg > 0 && rg < 1) { const [rx, ry] = [2720 + 70, GY - 310 + 90]; for (let k = 0; k < 4; k++) { const q = clamp(rg * 1.6 - k * .18); if (q <= 0 || q >= 1) continue; w.strokeStyle = rgba(GOLD.lit, .55 * (1 - q)); w.lineWidth = 4; w.beginPath(); w.arc(rx, ry, 60 + q * 1600, Math.PI * 1.05, Math.PI * 1.95); w.stroke(); } }
        // the row of people (AGE 38) and their markers above them
        if (out > 0) {
          const chartU = span(t, tMeas - .2, tMeas + .5) * (1 - span(t, tNob + .4, tNob + 1.2));
          const front = sineIO(span(t, tGen - 1.6, tGen - .2)), pick = (a) => a === 28 || a === 61;
          // reference lines 30 · 38 · 60
          if (chartU > 0) { w.save(); w.globalAlpha *= chartU * (1 - .6 * front); for (const [a, col, lab] of [[30, GOLD.lit, '30'], [60, ASH.lit, '60']]) { const yy = AY(a), k1 = a === 30 ? span(t, t11 - .3, t11 + .3) : span(t, t12 - .3, t12 + .3); w.strokeStyle = rgba(col, .25 + .5 * k1); w.lineWidth = 3; w.setLineDash([16, 12]); w.beginPath(); w.moveTo(RX0 - 60, yy); w.lineTo(ROWX(17) + 120, yy); w.stroke(); w.setLineDash([]); K.T(w, lab, ROWX(17) + 140, yy + 12, { size: 34, weight: 600, col, a: .4 + .6 * k1 }); }
            w.strokeStyle = rgba(CY.base, .6); w.lineWidth = 3; w.beginPath(); w.moveTo(RX0 - 60, AY(38)); w.lineTo(ROWX(17) + 120, AY(38)); w.stroke(); K.T(w, '38', ROWX(17) + 140, AY(38) + 12, { size: 34, weight: 600, col: CY.lit }); w.restore(); }
          { const pu = clamp(out * 2); w.save(); w.translate((RX0 + ROWX(17)) / 2, RY); w.scale(1, .16); w.fillStyle = K.rad(w, 0, 0, 1100, [[0, rgba(AMBER.lit, .22 * pu)], [1, rgba(AMBER.base, 0)]]); w.fillRect(-1100, -1100, 2200, 2200); w.restore(); }
          AGES.forEach((a, i) => {
            const k = span(out, i / 18 * .6, i / 18 * .6 + .4), door = STREET[[1, 2, 3, 4, 5, 6, 6, 6, 7, 6, 7, 8, 9, 7, 8, 9, 10, 11][i]], dx = door[0] + door[1] * .74, x = lerp(dx, ROWX(i), sineIO(k)), y = lerp(GY, RY, sineIO(k));
            const f = pick(a) ? front : 0, xf = lerp(x, a === 28 ? 2700 : 3100, f), yf = lerp(y, RY + 40, f), hf = RH * lerp(1, 1.5, f), dim = pick(a) ? 1 : 1 - .65 * front;
            w.save(); w.globalAlpha *= clamp(k * 3) * dim;
            K.person(w, xf, yf, hf * lerp(.9, 1, k), { pose: k < 1 && k > 0 ? 'walk' : 'stand', walk: k < 1 && k > 0 ? t * 8 + i : undefined, dir: ROWX(i) > dx ? 1 : -1, view: k >= 1 ? 'front' : 'side', light: -1, back: .3, rim: AMBER.lit });
            // the marker: lands on 38 (the calendar), spreads to the body's reading; extremes sink gold / rise ash on their sentences
            if (chartU > 0 && !pick(a) || (pick(a) && front < .1 && chartU > 0)) {
              const spread = span(t, tKid + .2 + i * .04, tKid + 1.2 + i * .04), ext = young(a) ? span(t, t11, t11 + .8) : old(a) ? span(t, t12, t12 + .8) : 1;
              const v = lerp(38, young(a) || old(a) ? lerp(38, a, ext) : a, young(a) || old(a) ? 1 : spread), col = young(a) && ext > .5 ? GOLD.lit : old(a) && ext > .5 ? ASH.lit : '#cfd8ff';
              const my = AY(v); w.save(); w.globalAlpha *= chartU; if (col === GOLD.lit) K.halo(w, x, my, 50, .6, GOLD.base, GOLD.core); w.fillStyle = col; w.beginPath(); w.arc(x, my, 13, 0, 7); w.fill();
              w.strokeStyle = rgba(col, .3); w.lineWidth = 2; w.beginPath(); w.moveTo(x, my + 14); w.lineTo(x, yf - hf - 10); w.stroke(); w.restore();
            }
            w.restore();
            if (pick(a) && front > 0) K.ageTag(w, xf, yf - hf - 40, a, { u: span(front, .5, 1), old: a > 38, size: 44 });
          });
          // the measuring line over the row (1.10): one cyan line sweeps left → right
          const ms = span(t, tMeas - .1, tMeas + 1.6); if (ms > 0 && ms < 1) { const xx = lerp(RX0 - 100, ROWX(17) + 100, sineIO(ms)); w.save(); w.globalCompositeOperation = 'lighter'; w.fillStyle = K.lin(w, xx - 80, 0, xx, 0, [[0, rgba(CY.base, 0)], [1, rgba(CY.base, .35)]]); w.fillRect(xx - 80, RY - RH - 40, 80, RH + 50); w.fillStyle = rgba(CY.core, .9); w.fillRect(xx - 2, RY - RH - 40, 4, RH + 50); w.restore(); }
          // the cake 38 between the two (1.13)
          if (front > 0) cake(w, t, 2900, RY + 40, 150, '38', span(front, .3, 1));
          // the fogged pane (1.14)
          // motion critic 24.12.: no hard-edged sliding rectangle any more: the fog blooms as soft breath-clouds that roll in from the left,
          // each cloud fading in as the front passes it (organic edges, nothing slides as a slab)
          const fp = sineIO(span(t, tNob - .3, tNob + 1.2)); if (fp > 0) { const x1 = lerp(RX0 - 700, ROWX(17) + 600, fp), y0 = AY(95), y1 = RY + 200, rr = K.prng(77);
            for (let k = 0; k < 150; k++) { const big = k < 34, bx = RX0 - 400 + rr() * 2500, by = y0 + (big ? .25 + .5 * rr() : rr()) * (y1 - y0), br = big ? 230 + rr() * 170 : 50 + rr() * 120;
              const f = K.smooth(clamp((x1 - bx) / 380)); if (f <= 0) continue; const dx = Math.sin(t * .35 + k) * 14;
              w.fillStyle = K.rad(w, bx + dx, by, br, [[0, rgba(big ? '#c9d3ee' : '#eef2ff', (big ? .2 : .15) * f)], [1, rgba('#eef2ff', 0)]]); w.fillRect(bx + dx - br, by - br, br * 2, br * 2); } }
        }
  };
  const T2 = { id: '1.06', out: { k: 'cut' },
    draw(ctx, t, s) {
      const c = cam2(t);
      town(ctx, t, c, { win: (i) => winT2(i, t), sign: signT2(t), after: (w) => { rowLayer(w, t); inWindow(w, YOURWIN, (q) => yourRoom(q, t)); } });
      // words
      const du = span(t, r('1.06') + .4, r('1.06') + 1) * (1 - span(t, t10 - .4, t10));
      if (du > 0) { caps(ctx, 'DUNEDIN', 112, 210, du, { size: 54, col: GOLD.lit, spacing: .3 }); caps(ctx, 'NEW ZEALAND', 116, 256, span(du, .3, 1), { size: 22, col: P.cream, spacing: .3 }); }
      K.say(ctx, t, { a: tThou - .1, ca: tThou + .3, b: t7 + .05, big: '≈ 1,000 people', caps: 'FOLLOWED SINCE THE YEAR THEY WERE BORN', size: 72, y: 380 });
      K.say(ctx, t, { a: t7 + .05, b: t10 - .1, big: 'Same town.', size: 64, y: 340 });
      K.say(ctx, t, { a: w2('schools', 0, t8 + .2), b: t10 - .1, big: 'Same schools.', size: 64, y: 410 });
      K.say(ctx, t, { a: w2('songs', 0, t9 + .3), b: t10 - .1, big: 'Same songs.', size: 64, y: 480 });
      const su = span(t, w2('thirty-eight', 0, t10 + .2) - .1, w2('thirty-eight', 0, t10 + .2) + .4) * (1 - span(t, r('1.15') - .5, r('1.15')));
      K.ageStamp(ctx, t, 112, 236, { u: su, from: 1, to: 38, k: span(t, t10, t10 + 1.1), size: 92 });
      if (span(t, tKid - .2, tKid + .3) > 0) { const ku = span(t, tKid - .2, tKid + .3) * (1 - span(t, t11 - .3, t11)); K.organIcon(ctx, 'kidney', 140, 330, 50, { col: CY.lit, a: ku }); toothIcon(ctx, 210, 330, 50, rgba(CY.lit, ku)); caps(ctx, 'MEASURED · KIDNEYS TO GUMS', 116, 392, ku, { size: 22, col: CY.lit, spacing: .2 }); }
      K.say(ctx, t, { a: w2('under thirty', 0, t11 + 1) - .1, b: t12 + .05, big: [['Under ', null], ['30', K.GOLDT]], size: 84, y: 400 });
      K.say(ctx, t, { a: w2('over sixty', 0, t12 + .8) - .1, b: t13 + .1, big: [['Over ', null], ['60', ASH.lit]], size: 84, y: 400 });
      K.say(ctx, t, { a: tGen - .1, b: t14 + .1, big: 'A generation', big2: 'apart', caps: 'SAME BIRTHDAY · BODIES OF 28 AND 61', size: 84, y: 340 });
      K.say(ctx, t, { a: tNob - .05, b: r('1.15') - .02, big: 'Nobody could', big2: 'see it', caps: 'NOT FROM THE OUTSIDE', size: 84, y: 340 });
    } };

  // ================================================================ T3 the doctor's window → the machine's reading line (1.15–1.16)
  const zD = 900 / DOCWIN[2], dc = [DOCWIN[0] + DOCWIN[2] / 2, DOCWIN[1] + DOCWIN[3] / 2], DROOMH = 1000 * DOCWIN[3] / DOCWIN[2];
  const cam3 = camKeys([[r('1.15') - .05, 1, 2900, 820, 1330, 590], [r('1.15') + .9, 1.1, dc[0], dc[1] + 80, 1220, 520], [r('1.15') + 1.6, zD, dc[0], dc[1], 1220, 500], [r('2.01') + 1, zD * 1.04, dc[0], dc[1], 1220, 500]]);
  // where the line lands on screen: x 960 (MR1 rhyme with the tube of c05)
  const mr1 = MRi('1.16');
  const T3 = { id: '1.15', out: mr1 ? { k: 'cut' } : { k: 'fn', lead: .3, dur: .7, fn: (ctx, u, dA, dB) => { dB(ctx); ctx.save(); ctx.globalAlpha *= 1 - sineIO(u); dA(ctx); ctx.restore(); } },   // no mid-roll here: dissolve on the same line
    draw(ctx, t, s) {
      const c = cam3(t), t16 = r('1.16'), tGuess = s.w('guessed', 0, r('1.15') + 1.6), tMach = s.w('a machine looks', 0, t16 + .1), tLittle = s.w('surprisingly little', 0, t16 + 3.2);
      // 24.12.: mid-roll 1 moved behind 2.09 (first mid-roll >= 2:00) -> no MR here: the room has sunk and the echo has left before the 0.7-s dissolve onto the same line (seam 111.1: the room no longer ghosts back in); once
      // sunk, the town is not drawn at all (under the dissolve's alpha the room leaked through the night overlay: room·a·(1−a))
      const tEnd = mr1 ? Tm.MR(mr1) : r('2.01') - .75, sink = sineIO(span(t, tEnd - 1.3, tEnd - .25));
      const morph = sineIO(span(t, tMach - .1, tMach + 1.1));
      // screen position of the disc after the morph: the line must stand at x 960
      const carry = 1 - span(t, r('1.15') + .1, r('1.15') + 1.1);
      if (sink < .999) town(ctx, t, c, { win: (i) => (WINS[i][5] === 'doc' ? lerp(winT2(i, t), .9, span(t, r('1.15'), r('1.15') + .8)) : winT2(i, t)), sign: signT2(t), after: (w) => { if (carry > 0) { w.save(); w.globalAlpha *= carry; rowLayer(w, t); w.restore(); } inWindow(w, DOCWIN, (q) => {
        room(q, t, DROOMH, .55);
        q.fillStyle = '#2a1d3a'; q.fillRect(260, 520, 520, 26); q.fillRect(300, 546, 18, 190); q.fillRect(720, 546, 18, 190);   // the desk
        K.du(q, 210, 700, 420, { view: 'side', hood: false, light: 1, back: .2, rim: AMBER.lit, look: .2 });
        q.save(); q.globalAlpha *= 1 - morph; K.person(q, 820, 700, 440, { view: 'side', dir: -1, light: -1, back: .3, rim: '#cfd8ff', look: .4 }); q.restore();
        const gq = span(t, tGuess - .5, tGuess + .2) * (1 - morph); if (gq > 0) { q.save(); q.globalAlpha *= gq; K.morphLine(q, K.qmarkPts(820, 150, 120), K.qmarkPts(820, 150, 120), 0, { w: 9, col: '#cfd8ff' }); q.fillStyle = '#cfd8ff'; q.beginPath(); q.arc(820, 150 + 120 * .24, 8, 0, 7); q.fill(); q.restore(); }
      }); } });
      // the machine disc + the ONE thin vertical reading line, in screen space (the line stands at x 960 for the rhyme with the tube)
      const [px, py] = camPt(c, DOCWIN[0] + 820 * DOCWIN[2] / 1000, DOCWIN[1] + 440 * DOCWIN[2] / 1000);
      if (sink > 0) { ctx.save(); ctx.globalAlpha *= sink; K.night(ctx, t, { glow: [960, 520, 900, .25], stars: 30, seed: 22 }); K.dust(ctx, 22, 90, 960, 560, 800, 340, t, .8); ctx.restore(); }   // the same drifting specks as c05 P1's first frames
      if (morph > 0) {
        const dx = lerp(px, 960, sineIO(span(t, tMach + .4, tMach + 1.4))), dy = lerp(py, 300, sineIO(span(t, tMach + .4, tMach + 1.4)));
        K.ai(ctx, dx, dy, 46 * morph, t, { a: morph * (1 - sink), think: .3 });
        const ln = span(t, tLittle - .5, tLittle + .4); if (ln > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 930, 0, 990, 0, [[0, rgba(CY.base, 0)], [.5, rgba(CY.base, .25)], [1, rgba(CY.base, 0)]]); ctx.fillRect(930, dy, 60, (840 - dy) * expoOut(ln)); ctx.fillStyle = CY.core; ctx.fillRect(958.5, dy, 3, (840 - dy) * expoOut(ln)); K.lineGlint(ctx, t, ln); ctx.restore(); }
      }
      K.say(ctx, t, { a: r('1.15') + .3, a2: tGuess - .1, b: t16 + .1, big: 'A doctor', big2: [['guessed', '#cfd8ff']], size: 84, y: 360 });
      K.say(ctx, t, { a: tMach, ca: tLittle, b: tEnd - .2, big: 'A machine looks', caps: 'IT NEEDS SURPRISINGLY LITTLE', size: 80, y: 420 });
    } };
  return [T1, T2, T3];
}
