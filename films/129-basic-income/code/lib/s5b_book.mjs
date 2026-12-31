// What it means for you: new pillars under the floor (5.22, 5.23), your wage book (5.24, 5.25), the page before it (5.26), and sandbags in the sun (5.27).
import { art, blob, form, halo, limb, lin, mix, orb, osc, P, personF, personS, q4, rgba, ring, s2, sh, trace, type, words, xo } from '../../../../bausatz/index.mjs';
import { chances, crowd, floorEdge, pillar, placed, stamp, WHO } from './signs.mjs';
import { filmed, fraction, inside, longShadow, rect, settle, track } from './s4_parts.mjs';
import { becomes, night, OAK, PRINT, SEA, sheet, smallPrint, under } from './s5b_parts.mjs';

// ── 5.22, 5.23 · what carries the floor now ──
const TOP = 270;
const THICK = 128;
const FOOT = 930;
const STEP = 132;
const oldX = (i) => 90 + i * 2 * STEP;
const NEW = Array.from({ length: 9 }, (_, i) => ({ x: oldX(i) + STEP, kind: i % 3 === 2 ? 'gold' : 'glass', i })); // nine new ones, six of them yours: two thirds
const HAND = { x: NEW[4].x - 118, y: FOOT + 16, h: 440 }; // you, beside the fifth
const vault = () => night('vault', 3200, 1700, [[1500, 900, 760, 1.7, 0.42], [1500, 230, 500, 2.4, 0.3]], { seed: 522 });
const riseAt = (i, s) => s.w('owners like') - 0.2 + 0.16 * i;
export const pillarShot = filmed(track((s) => [[s.a - 0.7, 1080, 520, 0.92], [s.w('disappears') + 0.1, 1150, 540, 0.8], [s.w('owners like') + 0.1, 1210, 530, 0.79, (u) => u], [s.w('new money') + 0.1, 1290, 520, 0.75], [s.w('I expected') + 0.75, HAND.x + 60, 772, 1.42], [s.b + 0.7, HAND.x + 80, 776, 1.52, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(vault(), -400, -260);
  form(ctx, rect(-400, FOOT - 40, 3400, 700), '#0c2136', sh(1200, FOOT - 60, 1200, FOOT + 200, '#3f8d8a', 0.6), sh(0, FOOT + 560, 0, FOOT + 240, SEA.ink, 0.9));
  const half = s.w('half the') - 0.05;
  const lifted = settle(riseAt(0, s) + 0.3, riseAt(8, s) + 0.45, t);
  const lost = settle(half + 0.2, s.w('disappears') + 0.5, t);
  const doubt = Math.max(0, t - s.w('to break') + 0.05); // the knock you were waiting for
  const knock = 5 * ring(doubt, 6, 4.5);
  const sag = 120 * lost * (1 - lifted) + knock;
  for (let i = 0; i < 18; i++) pillar(ctx, -60 + i * 150, FOOT - 36, 36, FOOT - 36 - TOP - THICK, { kind: i % 2 ? 'glass' : 'checks', haze: 0.6, grow: i % 2 ? xo(lin(riseAt(i / 2, s) + 0.1, riseAt(i / 2, s) + 0.7, t)) : 1, den: 0.5 });
  const pillars = [];
  for (let i = 0; i < 10; i++) { const broken = i % 2 ? lin(half + 0.09 * i, half + 0.09 * i + 0.8, t) : 0; pillars.push({ x: oldX(i), kind: 'checks', w: 84, broken }); }
  for (const { x, i } of NEW) { const on = lin(riseAt(i, s), riseAt(i, s) + 0.5, t); if (on > 0) { halo(ctx, x, FOOT - 200, 360 * on, i % 3 === 2 ? P.amber : '#6fd6c0', 0.3 * on); form(ctx, (q) => q.ellipse(x, FOOT + 10, 120 * on, 17 * on, 0, 0, 7), rgba(i % 3 === 2 ? P.amber : '#a9e4d2', 0.16 * on)); } }
  for (const { x, kind, i } of NEW) pillars.push({ x, kind, w: 96, grow: Math.min(1, xo(lin(riseAt(i, s), riseAt(i, s) + 0.55, t))) });
  for (const { x } of pillars) under(ctx, x + 14, FOOT + 4, 74, 0.4);
  const F = floorEdge(ctx, -500, TOP, 3500, { thick: THICK, foot: FOOT - TOP - THICK, sag, beams: 40, pillars: pillars.map((item) => (item.broken ? { ...item, broken: item.broken } : item)), den: 1, light: [1200, 900] });
  // dust falls where a new pillar meets the floor, and once more when it groans
  const v = chances(523, 90);
  const dust = (x, from, seed, count = 7) => { const age = t - from; if (age <= 0 || age > 1.3) return; for (let i = 0; i < count; i++) form(ctx, (q) => q.arc(x + 70 * (v[(seed + i) % 90] - 0.5), F.top(x) + THICK + 20 + 380 * age * age * (0.5 + v[(seed + i + 30) % 90]), 5 * (1 - age / 1.3) * (0.4 + v[(seed + i + 60) % 90]), 0, 7), rgba('#ecd9a8', 0.7)); };
  for (const { x, i } of NEW) dust(x, riseAt(i, s) + 0.34, i * 9);
  dust(NEW[4].x, s.w('to break') - 0.02, 3, 12); dust(NEW[3].x, s.w('to break') + 0.12, 40, 9);
  // on the edge of the floor
  const size = 98;
  const y = TOP + 98 + sag * 0.92;
  const ink = '#43231d';
  const at = (w, when) => [{ w, t: when }];
  words(ctx, t, at('OWNERS:', s.w('owners like')), 500, y, { size, color: ink });
  words(ctx, t, at('ABOUT', s.w('about two')), 840, y, { size, color: ink });
  const third = xo(lin(s.w('two-thirds') - 0.1, s.w('two-thirds') + 0.3, t));
  if (third > 0) inside(ctx, rect(1090, y - 110, 130, 130), (c) => fraction(c, '2', '3', 1106, y + (1 - third) * 110, size * 1.12, ink));
  words(ctx, t, [{ w: 'OF', t: s.w('of the new') }, { w: 'THE', t: s.w('the new') }, { w: 'NEW', t: s.w('new money') }, { w: 'MONEY', t: s.w('money I') }], 1226, y, { size, color: ink });
  // you, with your hand on it
  const come = settle(s.w('of the new') - 0.75, s.w('I expected') + 0.45, t);
  if (come > 0) {
    const x = HAND.x - 1300 * (1 - come);
    longShadow(ctx, x, HAND.y, HAND.h, -0.7, 0.2, '#040a18', 0.45);
    personS(ctx, x, HAND.y, HAND.h, { t, arms: come > 0.95 ? 'pull' : 'down', ph: (1300 * come) / (0.6 * HAND.h), amp: 1 - lin(0.92, 1, come), nod: 0.55 * lin(0.9, 1, come), dip: 14 * Math.exp(-3 * doubt) * (doubt > 0 ? 1 : 0), l: 0.4, r: 1, front: 1, shade: 0.65 });
  }
}, (t, s) => [960, 480, 1400, 0.38]);
const pillarBox = pillarShot.on(() => rect(NEW[4].x - 48, TOP + THICK + 40, 96, FOOT - TOP - THICK - 40));

// ── 5.24 to 5.26 · the wage book ──
const PAGE = { w: 860, h: 1080 };
const ROWS = 9;
const COL = { x: 120, y: 250, w: 620, step: 80 }; // the wages on a page
const COLUMN = [COL.x, COL.y, COL.w, ROWS * COL.step - 14];
const desk = () => night('desk of the wage book', 2900, 1800, [[1650, 700, 760, 1.3, 0.56]], { seed: 524, stops: [[0, '#050d17'], [0.4, '#0d2c33'], [0.75, '#24605a'], [1, '#8fd6b0']] });
const pageArt = (side, title, lines) => (c) => { // 860 × 1080, the spine on its right (side −1) or left (1)
  form(c, rect(0, 0, PAGE.w, PAGE.h), '#ddd0ae', side < 0 ? sh(-80, 0, 560, 0, '#fdf4d8', 0.7) : sh(PAGE.w + 60, 0, 300, 0, '#f6ebca', 0.65), side < 0 ? sh(PAGE.w + 10, 0, PAGE.w - 150, 0, '#6a5a78', 0.75) : sh(-10, 0, 150, 0, '#6a5a78', 0.75));
  title.forEach((text, i) => type(c, text, 110, 116 + i * 82, { size: 84, color: PRINT }));
  if (lines) for (let i = 0; i <= ROWS; i++) form(c, rect(COL.x - 14, COL.y - 10 + i * COL.step, COL.w + 28, 3), rgba('#7c6a8c', 0.5));
};
const wageRow = (c) => { // one wage: a strip of gold with a name somebody wrote. 620 × 66
  form(c, rect(0, 0, 620, 66), P.g3, sh(-20, -20, 380, 50, P.g1, 0.9), sh(660, 90, 420, 30, P.g4, 0.7));
  form(c, (q) => q.arc(38, 26, 12, 0, 7), rgba('#4a2d1c', 0.75)); form(c, (q) => { q.arc(38, 60, 22, Math.PI, 0); q.closePath(); }, rgba('#4a2d1c', 0.75));
  smallPrint(c, 84, 30, 250, 1, { color: '#4a2d1c', a: 0.65, thick: 7 });
  smallPrint(c, 460, 30, 120, 1, { color: '#4a2d1c', a: 0.65, thick: 7 });
};
const billArt = (c) => { // 720 × 610
  sheet(c, 0, 0, 720, 610, { shadow: 0 });
  type(c, 'THE WHOLE BILL', 50, 100, { size: 84, color: PRINT });
  smallPrint(c, 54, 146, 600, 14, { step: 31, thick: 6 });
};
/** Your people, paper figures that stand up out of the pages. Everybody does something else. x over both pages, y = their fold on the page, k = size. One place is empty */
const CAST = [
  { x: 300, y: 432, k: 0.74, what: 'bench', who: 1 }, { x: 610, y: 404, k: 0.7, what: 'boxes', who: 5 }, { x: 1190, y: 412, k: 0.7, what: 'measure', who: 9 }, { x: 1480, y: 424, k: 0.74, what: 'bench', who: 12 },
  { x: 170, y: 640, k: 0.94, what: 'broom', who: 8 }, { x: 520, y: 668, k: 0.98, what: 'glass', who: 3 }, { x: 1010, y: 652, k: 0.94, what: 'empty', who: 0 }, { x: 1330, y: 680, k: 0.98, what: 'boxes', who: 14 }, { x: 1590, y: 650, k: 0.95, what: 'glass', who: 6, flip: true },
];
const cabinet = (c) => form(c, rect(-130, -96, 260, 96), OAK[0], sh(0, -104, 0, -56, OAK[1], 0.85), sh(140, 0, -10, -40, OAK[2], 0.5));
const pane = (c, x, y, w, h) => { form(c, rect(x, y, w, h), '#5fb0a4', sh(x - 10, y - 10, x + w * 0.8, y + h * 0.7, SEA.foam, 0.85)); for (let i = 1; i < 9; i++) form(c, rect(x + (i * w) / 9, y, 3, h), rgba('#17565f', 0.4)); form(c, (q) => { q.rect(x - 7, y - 7, w + 14, h + 14); q.rect(x + w, y, -w, h); }, P.g3, sh(x - 20, y - 20, x + w, y + h, P.g0, 0.8)); };
/** One of them, 420 × 460 px, the fold at 210 / 440 */
const worker = (what, who, flip) => art(`129f worker ${what} ${who}`, 420, 460, (c) => {
  c.translate(210, 440);
  if (flip) c.scale(-1, 1);
  const look = { t: 0, ...crowd(who), l: 0.9, r: 0.5, shade: 0.5 };
  if (what === 'bench') {
    personS(c, -84, 0, 380, { ...look, arms: 'desk', bow: 0.12, nod: -0.3 });
    form(c, rect(-6, -168, 196, 20), OAK[0], sh(0, -172, 0, -150, OAK[1], 0.9)); for (const x of [10, 160]) form(c, rect(x, -148, 16, 148), OAK[2], sh(x - 4, 0, x + 12, 0, OAK[0], 0.8));
    pane(c, 74, -262, 92, 90);
  } else if (what === 'empty') { // the bench is there, nobody stands at it
    c.save(); Object.assign(c, { strokeStyle: rgba(PRINT, 0.75), lineWidth: 6 }); c.setLineDash([15, 12]); c.beginPath(); c.arc(0, -272, 40, 0, 7); c.moveTo(-78, -100); c.quadraticCurveTo(-82, -222, 0, -222); c.quadraticCurveTo(82, -222, 78, -100); c.stroke(); c.restore();
    cabinet(c);
  } else if (what === 'glass') personS(c, -40, 0, 390, { ...look, arms: 'carry', ph: 0.3, amp: 0.8, loadH: 230, load: (q, x, y) => pane(q, x - 60, y - 210, 200, 470) });
  else if (what === 'boxes') personF(c, 0, 0, 385, { ...look, arms: 'carry', load: (q, x, y) => { form(q, rect(x - 150, y - 60, 300, 210), '#a9794a', sh(x - 170, y - 80, x + 40, y + 120, '#ffdca0', 0.75)); form(q, rect(x - 22, y - 60, 44, 210), '#d8b27c'); } });
  else if (what === 'broom') { form(c, limb([[70, -300], [106, -20]], [6, 6]), OAK[0], sh(60, 0, 110, 0, OAK[1], 0.8)); form(c, [[84, -30], [130, -36], [150, 0], [82, 0]], '#d9a050', sh(80, -40, 120, 0, P.g0, 0.7)); personS(c, -40, 0, 390, { ...look, arms: 'pull', nod: -0.4 }); }
  else { personS(c, -60, 0, 385, { ...look, arms: 'open', act: 0.8 }); pane(c, 86, -236, 88, 236); }
}, 1.5);
/** The book lies on the desk: the spine is x = 960, both pages reach from y = 0 to 1080 */
const flipAt = (t, s) => q4(lin(s.w('as nearly') - 0.55, s.w('everyone') + 0.35, t));
export const bookShot = filmed((t, s) => { const base = track((q) => [[q.a - 0.7, 620, 430, 1.0], [q.w('those wages') + 0.2, 700, 460, 0.96, (u) => u], [q.w('you don') + 0.15, 960, 500, 0.86], [q.w('whole bill') + 0.3, 1050, 590, 0.8], [q.w('they do') + 0.1, 1090, 612, 0.82, (u) => u], [q.w('everyone') + 0.35, 960, 500, 0.83], [q.w('though') + 0.1, 966, 536, 0.86, (u) => u], [q.w('keep less') + 0.3, 950, 560, 0.86], [q.b + 0.7, 920, 575, 0.9, (u) => u]])(t, s); return { ...base, rot: -0.1 + 0.05 * lin(s.a, s.b, t) }; }, (ctx, t, s) => {
  ctx.drawImage(desk(), -480, -360);
  halo(ctx, 1500, 200, 1100, '#d8ffd0', 0.16);
  form(ctx, [[60, 30], [1900, 30], [1960, 1180], [120, 1180]], rgba('#030a12', 0.5));
  form(ctx, (q) => q.roundRect(70, -30, 1780, 1140, 16), '#174652', sh(1900, -60, 1100, 500, '#5fb0a6', 0.7), sh(0, 1160, 0, 900, '#071a2c', 0.7));
  const flip = flipAt(t, s);
  const left = 960 - PAGE.w;
  const later = s.w('nearly everyone') - 0.1;
  const paper = (c, key, x, side, title, lines) => stamp(c, `wage page ${key}`, PAGE.w, PAGE.h, pageArt(side, title, lines), x, 0, 1, 1.5);
  // ── this spread: what you used to pay, and what you pay now
  const gone = lin(s.w('you don') - 0.35, s.w('you don') + 0.35, t);
  const spreadLeft = (c, x) => { paper(c, 'used', x, -1, ['WAGES', 'YOU USED TO PAY'], true); };
  const billOver = (c) => {
    const bill = xo(lin(s.w('whole bill') - 0.35, s.w('whole bill') + 0.4, t));
    const keep = lin(s.w('owners keep') - 0.1, s.w('owners keep') + 0.35, t);
    if (keep > 0) halo(c, 960 + 430, COL.y + 640, 620, P.amber, 0.5 * keep);
    if (bill > 0) placed(c, 960 + 445 + 900 * (1 - bill), COL.y + 262 - 460 * (1 - bill), 1, 0.025 + 0.5 * (1 - bill), (q) => { form(q, rect(-346, -286, 720, 610), rgba('#120a24', 0.45)); stamp(q, 'the whole bill', 720, 610, billArt, -360, -305, 1, 1.5); });
  };
  const rowsMove = (c) => { // the wages wander over to your side
    for (let i = 0; i < ROWS; i++) {
      const come = xo(lin(s.w('you used') - 0.35 + 0.07 * i, s.w('you used') + 0.1 + 0.07 * i, t));
      const go = s2(lin(0.05 * i, 0.55 + 0.05 * i, gone));
      if (come <= 0) continue;
      const under = i < 7 ? 1 : 1 - lin(s.w('owners keep') - 0.15, s.w('owners keep') + 0.15, t); // the last two become the golden band
      if (under <= 0) continue;
      c.save(); c.globalAlpha *= under;
      const x = mix(left + COL.x, 960 + COL.x, go);
      const y = COL.y + i * COL.step - 70 * Math.sin(Math.PI * go);
      if (go > 0 && go < 1) form(c, rect(x + 16, y + 30 + 40 * Math.sin(Math.PI * go), COL.w, 66), rgba('#120a24', 0.35));
      inside(c, rect(x, y, COL.w * come, 66), (q) => stamp(q, 'one wage', 620, 66, wageRow, x, y, 1, 1.5));
      c.restore();
    }
  };
  // ── the page before: everybody is still there
  const popUp = (c, side) => {
    const x0 = side < 0 ? left : 960;
    paper(c, `before ${side}`, x0, side, [], false);
    CAST.forEach(({ x, y, k, what, who, flip: turned }, i) => {
      if ((x < 860) !== (side < 0)) return;
      const up = Math.max(0.02, xo(lin(later + 0.06 * i, later + 0.55 + 0.06 * i, t)) + 0.07 * ring(t - later - 0.06 * i - 0.2, 2.6, 5));
      placed(c, left + x, y, k, 0, (q) => {
        form(q, [[-110, 0], [120, 0], [190, 74 * up], [-60, 74 * up]], rgba('#2a1a3a', 0.32));
        q.transform(1, 0, 0.02 * Math.sin(t * 1.5 + i * 2), up, 0, 0); // paper: it trembles a little
        q.drawImage(worker(what, who, turned), -210, -440, 420, 460);
      });
    });
  };
  const spreadRight = () => { paper(ctx, 'now', 960, 1, ['NOW'], true); if (flip <= 0) spreadLeft(ctx, left); rowsMove(ctx); billOver(ctx); };
  if (flip <= 0) spreadRight();
  else {
    popUp(ctx, -1);
    if (flip < 1) spreadRight();
    // the leaf turns back over the spine
    const angle = Math.PI * flip;
    const wide = Math.cos(angle);
    if (flip >= 1) popUp(ctx, 1);
    else {
      const lift = Math.sin(angle);
      ctx.save();
      ctx.translate(960, 0);
      ctx.transform(-wide || 0.001, -0.16 * lift * (wide > 0 ? 1 : -1), 0, 1 + 0.03 * lift, 0, 0);
      if (wide > 0) { ctx.scale(-1, 1); ctx.translate(-960, 0); inside(ctx, rect(left, 0, PAGE.w, PAGE.h), (c) => { spreadLeft(c, left); }); form(ctx, rect(left, 0, PAGE.w, PAGE.h), rgba('#1a1030', 0.45 * lift)); }
      else { ctx.translate(-960, 0); inside(ctx, rect(960, -400, PAGE.w, PAGE.h + 400), (c) => popUp(c, 1)); form(ctx, rect(960, 0, PAGE.w, PAGE.h), rgba('#fff8e0', 0.25 * lift)); }
      ctx.restore();
    }
  }
  const title = [['NEARLY', 'nearly everyone'], ['EVERYONE', 'everyone still']];
  words(ctx, t, title.map(([w, at]) => ({ w, t: s.w(at) })), left + 60, 106, { size: 104, color: PRINT });
  words(ctx, t, [['STILL', 'still has'], ['HAS', 'has a'], ['A', 'has a'], ['JOB', 'job though']].map(([w, at]) => ({ w, t: s.w(at) })), 1010, 106, { size: 104, color: PRINT });
  // what is left for you: a golden band along the lower edge
  const shown = settle(s.w('owners keep') - 0.05, s.w('more than') + 0.2, t);
  if (shown > 0) {
    const less = settle(s.w('you keep') - 0.15, s.w('keep less') + 0.45, t);
    const wideBand = mix(COL.w + 20, PAGE.w * 2, flip);
    const x = mix(960 + COL.x - 10, left, flip);
    const y0 = COL.y + 590;
    const y = mix(y0, 826, flip) + 124 * less;
    const h = mix(196, 176, flip) - 124 * less;
    halo(ctx, x + wideBand / 2, y + h / 2, mix(500, 900, flip) * (1 - 0.4 * less), P.amber, 0.45 * shown * (1 - 0.5 * less), { flat: 0.4 });
    inside(ctx, rect(x, y, wideBand * shown, h), (c) => {
      form(c, rect(x, y, wideBand, h), P.g3, sh(x, y - 20, x + 120, y + h, P.g0, 0.9), sh(0, y + h + 20, 0, y + h * 0.4, P.g4, 0.7));
      if (flip < 0.15) { c.globalAlpha *= 1 - lin(0, 0.15, flip); words(c, t, [{ w: 'OWNERS', t: s.w('owners keep') }, { w: 'KEEP', t: s.w('keep more') }], x + 26, y + 84, { size: 82, color: '#43231d' }); words(c, t, [{ w: 'MORE', t: s.w('more than') }, { w: 'THAN', t: s.w('than they') }, { w: 'TODAY', t: s.w('today') }], x + 26, y + 168, { size: 82, color: '#43231d' }); }
    });
    if (t > s.w('you keep') - 0.1) words(ctx, t, [{ w: 'YOU', t: s.w('you keep') + 0.06 }, { w: 'KEEP', t: s.w('keep less') + 0.02 }, { w: 'LESS', t: s.w('less you') - 0.02 }], left + 60, 896, { size: 124, color: '#43231d' });
  }
}, (t, s) => [980, 470, 1250, 0.62]);
const wageColumn = bookShot.on(() => rect(960 - PAGE.w + COLUMN[0], COLUMN[1], COLUMN[2], COLUMN[3]));
export const bandOutline = bookShot.on(() => rect(960 - PAGE.w, 950, 1000, 52));
/** The glass pillar beside you becomes the column of your wages */
export const pillarToWages = becomes({
  from: pillarBox, to: wageColumn, lead: 0.5, dur: 1.15,
  paint(ctx, { x, y, w, h }, share) {
    placed(ctx, x, y, 1, -0.1 * share, (c) => {
      if (share < 0.76) pillar(c, 0, h / 2, w, h, { kind: 'glass', den: 1.5 });
      c.globalAlpha *= settle(0.2, 0.75, share);
      const row = h / ROWS;
      for (let i = 0; i < ROWS; i++) { c.save(); c.translate(-w / 2, -h / 2 + i * row); c.scale(w / 620, row / 73); stamp(c, 'one wage', 620, 66, wageRow, 0, 0, 1, 1.5); c.restore(); }
    });
  },
});

// ── 5.27 · a disaster that has not happened ──
const SUN = { x: 1330, y: 560, r: 250 };
const evening = () => night('dry evening', 2500, 1400, [[1330 + 250, 560 + 150, 620, 1.5, 0.86]], { seed: 527, stops: [[0, '#0c2340'], [0.35, '#1f5566'], [0.62, '#7d8f7a'], [0.82, '#e0a95a'], [1, '#ffe7a8']] });
const bagArt = (n) => (c) => { // 250 × 110
  form(c, (q) => blob(q, [[10, 60], [26, 14], [90, 6], [170, 8], [228, 18], [242, 62], [222, 100], [130, 106], [34, 102]]), ['#93876a', '#857c66', '#9f916f'][n], sh(262, -20, 120, 70, '#ffe2a0', 0.9), sh(-10, 130, 100, 50, '#3b3342', 0.75));
  Object.assign(c, { strokeStyle: rgba('#3b3342', 0.55), lineWidth: 4 });
  c.setLineDash([10, 8]); c.beginPath(); c.moveTo(212, 18); c.quadraticCurveTo(224, 56, 206, 96); c.stroke(); c.setLineDash([]);
  form(c, [[236, 44], [258, 30], [254, 58], [262, 78], [236, 70]], '#7b705c', sh(270, 20, 240, 50, '#ffe2a0', 0.7));
};
const wallTop = (x) => 520 - 60 * Math.sin((x + 200) / 420) + 0.12 * Math.max(0, x - 500);
const BAGS = (() => { const v = chances(527, 300); const list = []; for (let row = 0; row < 9; row++) for (let i = 0; i < 8; i++) { const x = -190 + i * 196 + (row % 2 ? 98 : 0) + 14 * (v[row * 8 + i] - 0.5); const y = 860 - row * 74; if (y < wallTop(x) || x > 1130 - row * 34) continue; list.push({ x, y, n: (row * 5 + i * 3) % 3, turn: 0.07 * (v[row * 8 + i + 100] - 0.5) }); } return list; })();
export const sandShot = filmed(track((s) => [[s.a - 0.7, 1090, 540, 1.12], [s.a + 0.5, 1020, 510, 1.04, (u) => u], [s.w('disaster') + 0.5, 920, 490, 0.98], [s.b + 0.7, 850, 480, 1.02, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(evening(), -250, -150);
  halo(ctx, SUN.x, SUN.y, 760, '#ffd98a', 0.4);
  form(ctx, (q) => q.arc(SUN.x, SUN.y, SUN.r + 3 * Math.sin(t), 0, 7), '#ffe9ac', sh(SUN.x, SUN.y + SUN.r, SUN.x, SUN.y - 60, P.g2, 0.85));
  form(ctx, (q) => { q.moveTo(-250, 700); q.bezierCurveTo(300, 640, 900, 720, 1300, 690); q.bezierCurveTo(1700, 660, 2000, 700, 2250, 690); q.lineTo(2250, 1300); q.lineTo(-250, 1300); q.closePath(); }, '#355a4a', sh(1500, 640, 1300, 860, '#e8b860', 0.75), sh(0, 1200, 0, 900, '#0f2a35', 0.85));
  // one house, dry, with its washing out
  form(ctx, rect(1560, 560, 190, 140), '#284a5c', sh(1540, 0, 1640, 0, '#ffd98a', 0.7)); form(ctx, [[1536, 566], [1774, 566], [1655, 480]], '#17324a', sh(1530, 560, 1640, 500, '#ffd98a', 0.6));
  form(ctx, rect(1632, 620, 40, 80), '#f0c878');
  form(ctx, [[-250, 830], [1240, 830], [820, 1240], [-250, 1240]], rgba('#0b2030', 0.55)); // the long shadow of the wall
  for (const { x, y, n, turn } of BAGS) placed(ctx, x + 125, y + 50, 1, turn, (c) => stamp(c, `sandbag ${n}`, 250, 110, bagArt(n), -130, -56, 1.06, 1.5));
  // the last bag: you put it on top
  const put = s.w('paying for') + 0.05;
  const yy = wallTop(560) + 26;
  const lay = xo(lin(put - 0.3, put + 0.15, t));
  personS(ctx, 470, yy + 6, 430, { t, arms: 'carry', hold: 1, low: 0.55 * lay, bow: 0.3 * lay, nod: -0.35 * lay + 0.4 * lin(s.w('happened') - 0.3, s.w('happened') + 0.2, t), turn: 1, l: 0.35, r: 1, front: 1, shade: 0.7, load: (c, lx, ly, lw) => placed(c, lx + 40, ly + 60, 1.5, 0, (q) => { q.translate(-125, -55); bagArt(0)(q); }) });
  // and the bill for it runs down the wall
  const run = xo(lin(put, put + 0.9, t));
  const flutter = (y) => 10 * Math.sin(t * 2.4 + y * 0.012) * (y / 420);
  const long = 60 + 380 * run;
  const [px, py] = [720, wallTop(720) + 34];
  const side = (dx) => Array.from({ length: 12 }, (_, i) => { const y = (i / 11) * long; return [px + dx + flutter(y), py + y]; });
  form(ctx, [...side(14), ...side(284).toReversed()].map(([x, y]) => [x, y + 14]), rgba('#0b2030', 0.4));
  form(ctx, [...side(0), ...side(270).toReversed()], '#eadfc2', sh(px + 330, 0, px + 60, 0, '#fffbe8', 0.9), sh(px - 40, 0, px + 90, 0, '#8d8a96', 0.5));
  inside(ctx, rect(px - 40, py, 360, long), (c) => { type(c, 'FLOOD WALL', px + 135 + flutter(90), py + 92, { size: 50, align: 'center', color: PRINT }); type(c, 'PAID', px + 135 + flutter(200), py + 212, { size: 112, align: 'center', color: PRINT }); smallPrint(c, px + 40 + flutter(280), py + 256, 190, 5, { step: 28, thick: 6 }); });
  // nothing but a dry meadow in front of it
  for (let i = 0; i < 26; i++) { const x = -160 + i * 92 + 30 * Math.sin(i * 7); const y = 980 + 40 * Math.sin(i * 3.1); const sway = 9 * osc(t, 1, i); for (const k of [-1, 0, 1]) form(ctx, [[x + k * 14 - 5, y], [x + k * 14 + 5, y], [x + k * 26 + sway, y - 74 - 20 * (k === 0)]], '#1d3f3c', sh(x + 40, y - 90, x, y, '#d9b060', 0.6)); }
}, [1200, 540, 1300, 0.42]);
