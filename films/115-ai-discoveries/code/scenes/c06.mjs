// Film 115 · 5 · CHECKING IS THE NEW GOLD (5.01 – 5.48). Four entries tested, tens of thousands of leads waiting; one company draws the map
// and pays for the digging → your entry waits on that money → three things: (1) independent testing money (public · foundations; the paper:
// "testing at a larger scale is needed"; Tao: ≈ 10 of ≈ 300 read, C12; maths can let a computer check, biology needs a lab and money;
// Google's charity arm: a second purse; whoever pays decides) · (2) every result in the open, failures included (Parcak: "We need other
// people to tell us we're wrong."; public data → private patents?) · (3) access without a leash (half the grant is a voucher; the gate
// belongs to one company; Shipman; no paid plan; in-house models for outsiders; the credit "belongs to whoever pursues this") → mid-roll 6.
import * as K from '../lib/f115_kit.mjs';
import { doorShot, listShot, questionShot, nameShot, quoteShot, versus, toClip } from './common.mjs';
const { P, GOLD, AMBER, CYAN, INK, STEEL, clamp, lerp, sineIO, rise, on, shot, TX, SB, BG, IC, STP, LN, STK, BOX, DISC, SAY, FN, night, SLIDE, mrPre } = K;
// a header for the three things: "1 OF 3" small, the title under it
const HEAD = (a, n, title) => [SB(a, `${n} OF 3`, 150, { size: 19, col: AMBER.lit }), TX(a, title, 196, { size: 30, col: GOLD.core })];
// a field of tiny dim leads (tens of thousands): deterministic dots, revealed by u
function leads(ctx, t, u, o = {}) {
  if (u <= 0) return; const r = K.prng(o.seed ?? 11), n = o.n ?? 2600; ctx.save();
  for (let i = 0; i < n; i++) { const x = 140 + r() * 1640, y = (o.y0 ?? 250) + r() * (o.h ?? 560), k = clamp(u * 3 - r() * 2); if (k <= 0) continue;
    ctx.fillStyle = K.rgba(i % 7 ? INK.sub : CYAN.body, .28 * k + .12 * Math.sin(t * 1.3 + i) * k); ctx.fillRect(x, y, 4, 4); }
  ctx.restore();
}
// a small cross (a result that did not hold): steel, never red
const crossMark = (ctx, x, y, s, u) => { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); ctx.restore(); };

export default function () {
  return [
    // 5.01 – 5.03 checking is the new gold; four entries have a first test; tens of thousands of leads are waiting
    shot({ id: '5.01', type: 'E', pre: mrPre('5.01', 5), push: .04, bg: night([960, 470, 1000, .45]),
      els: [IC('5.01', 'magnifier', 960, 330, 170, { col: GOLD.core, to: '5.02' }), BG('5.01', 'Checking is the new gold.', 560, { size: 84, to: '5.02' }),
        FN('5.03', (ctx, t, u) => leads(ctx, t, u)),
        FN('5.02', (ctx, t, u) => { for (let i = 0; i < 4; i++) { const k = clamp(u * 4 - i); if (k <= 0) continue; K.halo(ctx, 840 + i * 80, 520, 60, .5 * k, GOLD.base, GOLD.core); ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = GOLD.core; ctx.fillRect(820 + i * 80, 500, 40, 40); ctx.restore(); } }),
        TX(['5.02', .3], 'FOUR ENTRIES · A FIRST TEST', 620, { size: 28, col: GOLD.core }), SB('5.03', 'TENS OF THOUSANDS OF LEADS · WAITING', 680, { size: 22, col: P.cream })],
      out: SLIDE(-1) }),
    // 5.04 – 5.06 one company draws the map and pays for the digging; no villain's plot: one firm owns the machine and the budget
    shot({ id: '5.04', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [IC('5.04', 'building', 960, 380, 200, { col: CYAN.body }), SB('5.04', 'ONE COMPANY', 540, { size: 22, col: CYAN.body }),
        IC('map', 'map', 520, 400, 150, { col: P.cream }), TX('map', 'DRAWS THE MAP', 560, { x: 520, size: 24, col: P.cream }),
        IC('digging', 'shovel', 1400, 400, 150, { col: P.cream }), TX('digging', 'PAYS FOR THE DIGGING', 560, { x: 1400, size: 24, col: P.cream }),
        SB('5.05', 'NO VILLAIN’S PLOT', 660, { size: 22, col: AMBER.lit, to: '5.06' }),
        DISC(['5.06', .3], 800, 720, 34), FN(['5.06', .5], (ctx, t, u) => K.coins(ctx, 1120, 740, 8, t, u, { r: 34 })), TX(['5.06', .4], 'THE MACHINE · THE BUDGET', 800, { size: 24, col: GOLD.lit })],
      out: SLIDE(-1) }),
    // 5.07 – 5.08 the entry you picked: whether it reaches a bench depends mostly on that one company's money
    shot({ id: '5.07', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [FN('5.07', (ctx, t, u) => K.entryCard(ctx, t, { x: 400, y: 470, w: 300, h: 390, u, icon: 'question', title: 'Your pick', status: 'WAITING', scol: AMBER.shade, glow: .3 })),
        LN('5.08', [600, 470, 1360, 470], { col: K.rgba(GOLD.lit, .7), lw: 4, dash: [12, 12] }), IC('bench', 'microscope', 1500, 440, 170, { col: P.cream }), TX('bench', 'A BENCH', 600, { x: 1500, size: 24, col: P.cream }),
        IC('money', 'building', 980, 340, 110, { col: CYAN.body }), FN('money', (ctx, t, u) => K.coins(ctx, 980, 560, 9, t, u, { r: 40 })), SB('money', 'ONE COMPANY’S MONEY', 640, { x: 980, size: 20, col: GOLD.lit })],
      out: SLIDE(-1) }),
    // 5.09 – 5.10 what would it take to open the last lock for everybody? three things
    doorShot('5.09', { c0: [960, 540, 1.0], hi: 3, push: .02, cam: [['5.09', 990, 550, 1.06, 3]],
      els: [TX('5.10', 'THREE THINGS', 520, { x: 400, size: 36, col: GOLD.core })], out: SLIDE(-1) }),
    // 5.11 – 5.13 first: testing money not from the company that made the claims; public money; foundation money
    shot({ id: '5.11', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [...HEAD('5.11', 1, 'INDEPENDENT TESTING MONEY'), SB('5.11', 'NOT FROM THE COMPANY THAT MADE THE CLAIMS', 250, { size: 21, col: P.cream }),
        IC('5.11', 'microscope', 960, 520, 160, { col: P.cream }), SB('5.11', 'THE COMPANY’S BENCH', 650, { size: 19 }),
        IC('5.12', 'building', 520, 500, 150, { col: GOLD.lit }), TX('5.12', 'PUBLIC MONEY', 650, { x: 520, size: 26, col: GOLD.lit }),
        IC('5.13', 'purse', 1400, 500, 150, { col: GOLD.lit }), TX('5.13', 'FOUNDATION MONEY', 650, { x: 1400, size: 26, col: GOLD.lit })],
      out: SLIDE(-1) }),
    // 5.14 the company's own paper: "testing at a larger scale is needed to learn how often conjectures hold."
    quoteShot('5.14', 'Anthropic', 'THE COMPANY’S OWN PAPER', 'ANTHROPIC PAPER · 17 DEC 2026', { from: 'testing', size: 60, warm: ['larger'], out: SLIDE(-1),
      els: [SB('5.14', 'IT ADMITS', 330, { x: 700, al: 'left', size: 20, col: P.cream })] }),
    // 5.15 – 5.17 mathematics has the same problem: Terence Tao had looked at about ten of some three hundred machine-written papers
    shot({ id: '5.15', type: 'M', bg: night([960, 470, 1000, .42]),
      els: [TX('5.15', 'MATHEMATICS · THE SAME PROBLEM', 170, { size: 28 }), FN('5.15', (ctx, t, u) => K.pages(ctx, t, { n: u, x: 560, y: 760 })),
        K.NAME('5.16', 'Terence Tao', 'MATHEMATICIAN', { x: 1360, y: 300, size: 64 }),
        { k: 'grid', at: '5.17', x: 1153, y: 410, c: 16, g: 5, cols: 20, n: 300, colFn: (i) => (i % 31 === 3 ? [GOLD.core, 1, .5] : [INK.sub, .35, 0]) },
        TX('5.17', '≈ 10 READ OF ≈ 300', 765, { x: 1360, size: 26, col: GOLD.core }), SB('5.17', 'MACHINE-WRITTEN PAPERS', 805, { x: 1360, size: 19 })],
      out: SLIDE(-1) }),
    // 5.18 here is how he describes the rest → C12 (clip) or C12e (the quote card)
    nameShot('5.18', 'Terence Tao', 'MATHEMATICIAN', { icon: 'page', icol: P.cream, size: 84, out: toClip([720, 360, 480]) }),
    quoteShot('C12e', 'Terence Tao', 'MATHEMATICIAN', 'NUMBERPHILE · OCT 2026', { size: 44, y: 450, warm: ['good', 'rubbish'], out: SLIDE(-1) }),
    // 5.20 good work and rubbish, in unknown shares
    shot({ id: '5.20', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [...versus('5.20', ['5.20', 'check', 'GOOD WORK', null, GOLD.core], ['rubbish', 'page', 'RUBBISH', null, STEEL.lit], { sign: ['shares', '?'] }),
        SB('shares', 'IN UNKNOWN SHARES', 720, { size: 22, col: P.cream })],
      out: SLIDE(-1) }),
    // 5.21 – 5.22 a mathematician can let a computer check each step; a biologist needs a laboratory, and money
    shot({ id: '5.21', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [...versus('5.21', ['5.21', 'laptop', 'A COMPUTER CHECKS EACH STEP', 'THE MATHEMATICIAN', P.cream], ['5.22', 'microscope', 'A LABORATORY · AND MONEY', 'THE BIOLOGIST', AMBER.lit]),
        IC(['5.21', .8], 'check', 700, 300, 70, { col: GOLD.core }), FN(['5.22', 1], (ctx, t, u) => K.coins(ctx, 1470, 500, 6, t, u, { r: 30 }))],
      out: SLIDE(-1) }),
    // 5.23 – 5.26 the money has begun to move: on the very day, Google's charity arm opened its own fund for lab tests — a second purse
    shot({ id: '5.23', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [TX('5.23', 'THE MONEY HAS BEGUN TO MOVE', 170, { size: 28 }),
        IC('5.23', 'purse', 640, 430, 190, { col: CYAN.body }), TX('5.23', 'THE COMPANY’S FUND', 600, { x: 640, size: 24, col: CYAN.body }),
        IC('5.24', 'purse', 1280, 430, 190, { col: GOLD.lit }), TX('5.24', 'GOOGLE’S CHARITY ARM', 600, { x: 1280, size: 24, col: GOLD.lit }), SB('5.24', 'A FUND FOR LAB TESTS · THE SAME DAY', 642, { x: 1280, size: 19, col: P.cream }),
        SB('5.25', 'ANOTHER TECH GIANT, YES', 760, { size: 21, col: INK.sub, to: '5.26' }), BG(['5.26', .4], 'A second purse.', 780, { size: 64 })],
      out: SLIDE(-1) }),
    // 5.27 – 5.28 the objection: the company already pays, why not let it? because whoever pays decides what gets tested
    shot({ id: '5.27', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [SB('5.27', 'THE OBJECTION', 170, { size: 21, col: AMBER.lit }), TX('5.27', '“THE COMPANY ALREADY PAYS. WHY NOT LET IT?”', 220, { size: 28, col: P.cream }),
        IC(['5.27', .6], 'building', 420, 520, 150, { col: CYAN.body }), FN(['5.27', 1], (ctx, t, u) => K.coins(ctx, 420, 700, 6, t, u, { r: 34 })),
        { k: 'grid', at: '5.28', x: 780, y: 380, c: 26, g: 7, cols: 24, n: 192, colFn: (i) => ([5, 9, 30, 52, 77, 101, 140].includes(i) ? [GOLD.core, 1, .5] : [INK.sub, .3, 0]) },
        LN(['5.28', .6], [540, 520, 740, 520], { col: GOLD.lit, lw: 4 }), BG(['5.28', 1], 'Whoever pays decides what gets tested.', 790, { size: 54 })],
      out: SLIDE(-1) }),
    // 5.29 – 5.32 second: every result in the open, failures included; today only asked — it should be a condition
    shot({ id: '5.29', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [...HEAD('5.29', 2, 'EVERY RESULT IN THE OPEN'),
        FN('5.29', (ctx, t, u, s) => { for (let i = 0; i < 6; i++) { const k = clamp(u * 6 - i), x = 420 + i * 210; if (k <= 0) continue; const fail = i % 3 === 1;
          K.entryCard(ctx, t, { x, y: 450, w: 160, h: 210, u: k, icon: 'page', title: '', head: ' ', status: fail ? (on(t, s, '5.30') > 0 ? 'FAILED' : '') : 'HELD', scol: fail ? STEEL.base : undefined, su: fail ? on(t, s, '5.30') : 1 }); } }),
        TX('5.30', 'FAILURES INCLUDED', 640, { size: 26, col: STEEL.lit }),
        SB('5.31', 'TODAY: THE FUNDED LABS ARE ASKED', 740, { x: 600, size: 21, col: P.cream }), STP('5.32', 'A CONDITION', 1330, 740, { size: 40 })],
      out: SLIDE(-1) }),
    // 5.33 – 5.34 the scientist who answered the Maya claim: "We need other people to tell us we're wrong."
    quoteShot('5.33', 'Sarah Parcak', 'ANSWERED THE MAYA CLAIM', 'SCIENTIFIC AMERICAN · 19 NOV 2026', { from: '5.34', size: 66, warm: ['wrong.”', 'wrong."', 'wrong.'], out: SLIDE(-1),
      els: [SB('5.33', 'THE REASON, IN ONE LINE', 330, { x: 700, al: 'left', size: 20, col: P.cream })] }),
    // 5.35 – 5.36 what a machine pulls out of public data: private property? a public answer before the patents pile up
    shot({ id: '5.35', type: 'M', push: .04, bg: (ctx, t, s) => K.dna(ctx, t, { letters: 1, amp: 90, y: 380 }),
      els: [TX('5.35', 'PUBLIC DATA', 170, { size: 26 }), FN('private', (ctx, t, u) => { for (let i = 0; i < 5; i++) { const k = clamp(u * 2 - i * .25); if (k <= 0) continue; ctx.save(); ctx.globalAlpha *= k; ctx.translate(760 + i * 100, 690 - i * 8); ctx.scale(.9, .9); K.ICON.patent(ctx, t, { col: AMBER.lit }); ctx.restore(); } }),
        TX('private', 'PRIVATE PROPERTY?', 800, { size: 28, col: AMBER.lit, to: '5.36' }), TX(['5.36', .4], 'A PUBLIC ANSWER · BEFORE THE PATENTS PILE UP', 800, { size: 26, col: GOLD.core })],
      out: SLIDE(-1) }),
    // 5.37 – 5.41 third: access without a leash. almost half of each grant is a voucher for the company's own machines; a good gate — one company's
    shot({ id: '5.37', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [...HEAD('5.37', 3, 'ACCESS WITHOUT A LEASH'), IC('5.37', 'chain', 960, 470, 170, { col: P.cream, to: '5.38' }),
        FN('5.38', (ctx, t, u, s) => { const k = sineIO(clamp(u)), x0 = 460, w = 1000, split = .55; ctx.save(); ctx.globalAlpha *= u * (1 - on(t, s, '5.40', .6));
          ctx.fillStyle = K.rgba(GOLD.lit, .85); ctx.fillRect(x0, 360, w * split * k, 70); ctx.fillStyle = K.rgba(CYAN.body, .8); ctx.fillRect(x0 + w * split, 360, w * (1 - split) * clamp(on(t, s, '5.39', 1)), 70);
          K.caps(ctx, 'CASH', x0 + w * split / 2, 470, k, { size: 22, col: GOLD.lit, align: 'center' }); K.caps(ctx, 'ALMOST HALF: A VOUCHER', x0 + w * (split + 1) / 2, 470, on(t, s, '5.39'), { size: 22, col: CYAN.body, align: 'center' });
          K.caps(ctx, 'TO SPEND ON THE COMPANY’S OWN MACHINES', x0 + w * (split + 1) / 2, 505, on(t, s, '5.39'), { size: 17, col: P.cream, align: 'center' }); ctx.restore(); }),
        FN(['5.40', .6], (ctx, t, u, s) => { ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = K.rgba(GOLD.lit, .9); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(420, 800); ctx.lineTo(420, 480); ctx.arc(620, 480, 200, Math.PI, 0); ctx.lineTo(820, 800); ctx.stroke();
          K.padlock(ctx, 620, 430, 90, t, { open: .8, icon: 'key' }); ctx.restore(); }),
        TX(['5.40', .6], 'A GOOD GATE', 420, { x: 1300, size: 30, col: GOLD.core }), SB(['5.40', .6], 'A FREE YEAR · A FREE PROTEIN LIBRARY', 470, { x: 1300, size: 20, col: P.cream }),
        IC('5.41', 'building', 1300, 600, 100, { col: CYAN.body }), TX('5.41', 'BELONGS TO ONE COMPANY', 710, { x: 1300, size: 28, col: CYAN.body })],
      out: SLIDE(-1) }),
    // 5.42 Seth Shipman (Gladstone): researchers using the tool themselves rather than accepting a ready-made guess from the company
    shot({ id: '5.42', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [K.NAME('5.42', 'Seth Shipman', 'GLADSTONE INSTITUTES', { y: 220, size: 56 }),
        ...versus('rather', ['rather', 'person', 'USING THE TOOL THEMSELVES', 'RESEARCHERS', AMBER.lit], ['ready-made', 'form', 'A READY-MADE GUESS', 'FROM THE COMPANY', CYAN.body], { sign: ['ready-made', '>'] })],
      out: SLIDE(-1) }),
    // 5.43 – 5.44 the grant should not hang on a paid plan; outside scientists should get the in-house models
    listShot('5.43', [['5.43', 'THE GRANT · NO PAID PLAN REQUIRED', 'form'], ['5.44', 'THE IN-HOUSE MODELS · FOR OUTSIDE SCIENTISTS', 'key', 'LIKE MODEL 7']],
      { title: ['5.43', 'WHAT SHOULD CHANGE'], x: 560, y0: 380, dy: 160, size: 32, out: SLIDE(-1) }),
    // 5.45 – 5.46 the credit "belongs to whoever pursues this and turns one of these into something." — hold the company to that sentence
    quoteShot('5.45', 'Eric Kauderer-Abrams', 'HEAD OF BIOLOGY, ANTHROPIC', 'FORTUNE · 17 DEC 2026', { from: 'belongs', end: '5.46', size: 58, warm: ['whoever'], out: SLIDE(-1),
      els: [SB('5.45', 'THE CREDIT', 330, { x: 700, al: 'left', size: 20, col: P.cream }), TX('5.46', 'HOLD THE COMPANY TO THAT SENTENCE', 720, { x: 700, al: 'left', size: 28, col: AMBER.lit })] }),
    // 5.47 the work for governments, foundations and the company itself
    shot({ id: '5.47', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [TX('5.47', 'THE WORK FOR', 220, { size: 28 }),
        IC('governments', 'building', 520, 450, 150, { col: GOLD.lit }), TX('governments', 'GOVERNMENTS', 610, { x: 520, size: 26, col: GOLD.lit }),
        IC('foundations', 'purse', 960, 450, 150, { col: GOLD.lit }), TX('foundations', 'FOUNDATIONS', 610, { x: 960, size: 26, col: GOLD.lit }),
        IC('itself', 'building', 1400, 450, 150, { col: CYAN.body }), TX('itself', 'THE COMPANY ITSELF', 610, { x: 1400, size: 26, col: CYAN.body })],
      out: SLIDE(-1) }),
    // 5.48 mid-roll 6: but what can one person with a laptop do tonight? (hard cut)
    questionShot('5.48', { warm: ['tonight?'], els: [IC('5.48', 'laptop', 960, 280, 130, { col: GOLD.lit })] }),
  ];
}
