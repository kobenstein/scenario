// Film 115 · ACT 4 · THE FOURTH LOCK: THE LABORATORY (4.01 – 4.44). Not from your living room → guess → knowledge → the three known steps
// (test · repeat by someone with nothing to gain · publish, failures too) → the catalog held against them → the team's head (C4) → the honest
// count (266 untested, 4 with a first test, all in the company's own lab) → the lab is slow → who gains (narrative: Gladstone, Amodei on TV,
// the stock debut, CNN) → the grant terms → the verdict → the question behind the fourth lock → mid-roll 5.
import * as K from '../lib/f115_kit.mjs';
import { doorShot, LOCKCAM, listShot, questionShot, nameShot, quoteShot, grid270, toClip } from './common.mjs';
const { P, GOLD, AMBER, CYAN, INK, clamp, lerp, sineIO, on, shot, TX, SB, BG, NM, IC, STP, LN, STK, BOX, DISC, SAY, FN, night, PULL, SLIDE, IRIS, mrPre } = K;

export default function () {
  return [
    // 4.01 – 4.02 the fourth lock: the laboratory
    doorShot('4.01', { pre: mrPre('4.01', 4), c0: LOCKCAM(3, 1.6), hi: 3, cam: [['4.02', ...LOCKCAM(3, 1.75), 2.2]], out: SLIDE(-1) }),
    // 4.03 – 4.04 this lock is different: you cannot open it from your living room
    shot({ id: '4.03', type: 'M', push: .03, bg: (ctx, t, s) => K.room(ctx, t, { you: 1, lamp: 1,
      screen: (c, x, y, w, h, tt) => K.padlock(c, x + w / 2, y + h / 2 + 30, 150, tt, { icon: 'tube', glow: .4 }) }),
      els: [TX('4.03', 'THIS LOCK IS DIFFERENT', 200, { size: 28 }), SB('4.04', 'NOT FROM YOUR LIVING ROOM', 250, { size: 22, col: AMBER.lit })],
      out: SLIDE(-1) }),
    // 4.05 – 4.06 it turns a guess into knowledge; how it opens is well known
    shot({ id: '4.05', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [IC('4.05', 'question', 520, 440, 190, { col: CYAN.body }), TX('4.05', 'A GUESS', 640, { x: 520, size: 30, col: CYAN.body }),
        LN('4.05', [700, 440, 1180, 440], { col: GOLD.lit, lw: 5 }), IC('4.05', 'tube', 940, 340, 110, { col: GOLD.lit }),
        IC(['4.05', 1], 'check', 1400, 440, 190, { col: GOLD.core }), TX(['4.05', 1], 'KNOWLEDGE', 640, { x: 1400, size: 30, col: GOLD.core }),
        SB('4.06', 'HOW IT OPENS IS WELL KNOWN', 760, { size: 22, col: P.cream })],
      out: SLIDE(-1) }),
    // 4.07 – 4.10 the three known steps, on the lab bench: test (the microscope) · repeat, by somebody with nothing to gain (other hands) ·
    // publish, even when it fails (the page); then the catalog held against them
    shot({ id: '4.07', type: 'M', push: .03, bg: (ctx, t, s) => K.bench(ctx, t, { u: 1, hands: on(t, s, '4.08', 1) }),
      els: [TX('4.07', 'HOW A GUESS BECOMES KNOWLEDGE', 170, { size: 26 }),
        TX('4.07', '1 · TEST', 400, { x: 980, size: 28, col: P.cream }), SB('4.07', 'SOMEBODY TESTS THE GUESS', 436, { x: 980, size: 18 }),
        TX('4.08', '2 · REPEAT', 290, { x: 1330, size: 28, col: AMBER.lit }), SB('4.08', 'BY SOMEBODY WITH NOTHING TO GAIN', 326, { x: 1330, size: 18, col: P.cream }),
        IC('4.09', 'page', 1700, 520, 110, { col: GOLD.lit }), TX('4.09', '3 · PUBLISH', 640, { x: 1700, size: 28, col: GOLD.lit }), SB('4.09', 'EVEN WHEN IT FAILS', 676, { x: 1700, size: 18, col: P.cream }),
        FN('4.10', (ctx, t, u) => K.entryCard(ctx, t, { x: 380, y: 520, w: 280, h: 360, u, icon: 'page', title: 'The catalog', status: 'STEP 1?', glow: .3 })), SB('4.10', 'HELD AGAINST THAT', 740, { x: 380, size: 19, col: P.cream })],
      out: SLIDE(-1) }),
    // 4.11 the head of the team is blunt → C4 (clip) or C4e (the quote card)
    nameShot('4.11', 'Eric Kauderer-Abrams', 'HEAD OF BIOLOGY · ANTHROPIC', { icon: 'microscope', size: 80, out: toClip([720, 360, 480]) }),
    quoteShot('C4e', 'Eric Kauderer-Abrams', 'HEAD OF BIOLOGY, ANTHROPIC', 'ANTHROPIC PODCAST · 17 DEC 2026', { size: 44, y: 450, warm: ['discoveries.', 'lab'], out: SLIDE(-1) }),
    // 4.15 – 4.19 the honest count: 266 untested · 4 with a first test, all in the company's own lab · no independent repeat · authors with a stake
    shot({ id: '4.15', type: 'E', bg: night([960, 440, 1000, .42]),
      els: [TX('4.15', 'THE HONEST COUNT', 170, { size: 28 }),
        grid270('4.15', (i, t, s) => (K.FOUR.includes(i) ? [GOLD.core, .35 + .65 * on(t, s, '4.17'), .6 * on(t, s, '4.17')] : [INK.sub, .3 + .2 * on(t, s, '4.16'), 0]), { y: 250, c: 30, g: 7 }),
        NM('4.16', 266, 700, { x: 600, size: 96, dur: 1.4 }), SB('4.16', 'UNTESTED', 760, { x: 600, size: 22, col: P.cream }),
        NM('4.17', 4, 700, { x: 1320, size: 96, dur: .6 }), SB('4.17', 'A FIRST LAB TEST · THE COMPANY’S OWN LAB', 760, { x: 1320, size: 20, col: GOLD.core }),
        STP('4.18', 'NO INDEPENDENT REPEAT', 960, 470, { size: 40 }),
        FN('4.19', (ctx, t, u) => { ctx.save(); ctx.globalAlpha *= u; K.panel(ctx, 470, 800, 980, 64, 1, { fa: .8, ea: .25 }); ctx.restore(); }),
        IC('4.19', 'building', 540, 832, 44, { col: CYAN.body, lw: 6 }), SB('4.19', 'EVERY AUTHOR WORKS FOR THE COMPANY · MAY HOLD A STAKE', 840, { x: 1000, size: 19, col: P.cream })],
      out: SLIDE(-1) }),
    // 4.20 the company itself: some entries "will undoubtedly prove false; others may already be known to scientists."
    shot({ id: '4.20', type: 'E', push: .03, bg: night([960, 440, 1000, .42]),
      els: [IC('4.20', 'building', 960, 230, 120, { col: CYAN.body }), SB('4.20', 'THE COMPANY ITSELF', 330, { size: 21, col: CYAN.body }),
        SAY('4.20', { from: 'will', y: 520, size: 58, w: 1300, q: true, warm: ['false;', 'false'] })],
      out: SLIDE(-1) }),
    // 4.21 – 4.24 the lab is slow: hours for the key experiment, weeks for the whole test; the lab sets the pace
    shot({ id: '4.21', type: 'M', cam: [['4.22', 1040, 560, 1.06, 2.4]], bg: (ctx, t, s) => K.bench(ctx, t, { u: 1, hands: on(t, s, '4.22', 1), clock: on(t, s, '4.23', 1) }),
      els: [TX('4.21', 'THE LAB IS SLOW', 200, { size: 28, to: '4.24' }), TX('4.22', 'THE KEY EXPERIMENT: HOURS', 330, { x: 560, size: 26, col: P.cream }),
        TX('4.23', 'THE WHOLE TEST: WEEKS', 400, { x: 560, size: 26, col: AMBER.lit }), BG(['4.24', .4], 'The lab sets the pace.', 225, { size: 64 })],
      out: SLIDE(-1) }),
    // 4.25 – 4.27 who gains? a scientist at the Gladstone Institutes: "implicit support for that narrative …"; that word, narrative, matters
    shot({ id: '4.25', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [FN('4.25', (ctx, t, u) => K.coins(ctx, 960, 600, 16, t, u, { r: 60 })), TX('4.25', 'WHO GAINS?', 230, { size: 34, col: GOLD.core }),
        IC('4.25', 'building', 560, 470, 170, { col: CYAN.body }), SB('4.25', 'THE COMPANY', 620, { x: 560, size: 20, col: CYAN.body }),
        IC(['4.25', .5], 'people', 1360, 470, 170, { col: AMBER.lit }), SB(['4.25', .5], 'THE LABS · THE PUBLIC', 620, { x: 1360, size: 20, col: AMBER.lit })],
      out: SLIDE(-1) }),
    quoteShot('4.26', 'Seth Shipman', 'GLADSTONE INSTITUTES', 'WIRED · 17 DEC 2026', { from: 'implicit', size: 54, warm: ['narrative'], out: SLIDE(-1),
      els: [SB('every lab', 'EVERY LAB THAT TESTS AN ENTRY LENDS', 330, { x: 700, al: 'left', size: 20, col: P.cream })] }),
    shot({ id: '4.27', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [BG('4.27', 'narrative', 470, { size: 150, warm: .9 }), SB(['4.27', 1], 'THAT WORD MATTERS', 600, { size: 22, col: P.cream })],
      out: SLIDE(-1) }),
    // 4.28 – 4.29 days before the catalog: Dario Amodei on American television: "There is a flurry of things coming …"
    nameShot('4.28', 'Dario Amodei', 'CHIEF EXECUTIVE · ANTHROPIC', { icon: 'tv', size: 84, out: SLIDE(-1),
      els: [SB('television', 'ON AMERICAN TELEVISION · DAYS BEFORE THE CATALOG', 700, { size: 20, col: P.cream })] }),
    quoteShot('4.29', 'Dario Amodei', 'CHIEF EXECUTIVE, ANTHROPIC', 'CBS · 13 DEC 2026', { size: 58, warm: ['flurry'], out: SLIDE(-1) }),
    // 4.30 the biggest stock market debut in Wall Street history
    shot({ id: '4.30', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [IC('4.30', 'stock', 960, 380, 220, { col: GOLD.lit }), TX('4.30', 'THE BIGGEST STOCK MARKET DEBUT', 620, { size: 30, col: P.cream }), SB('4.30', 'IN WALL STREET HISTORY', 670, { size: 22 })],
      out: SLIDE(-1) }),
    // 4.31 CNN in October: finds like these help tech bosses "craft a more positive narrative."
    quoteShot('4.31', 'CNN', 'NEWS REPORT', 'CNN · 8 OCT 2026', { from: 'craft', size: 64, warm: ['narrative.”', 'narrative."', 'narrative.'], out: SLIDE(-1),
      els: [SB('4.31', 'FINDS LIKE THESE HELP TECH BOSSES', 330, { x: 700, al: 'left', size: 20, col: P.cream })] }),
    // 4.32 – 4.38 read the terms
    listShot('4.32', [
      ['4.33', 'THE MONEY GOES TO INSTITUTIONS', 'building', 'NOT TO INDIVIDUALS'],
      ['4.34', 'A PAID CLAUDE PLAN REQUIRED', 'form', 'TO RECEIVE IT'],
      ['4.35', 'THE FIRST YEAR IS FREE', 'calendar'],
      ['4.36', 'FUNDED LABS KEEP THEIR RESULTS', 'check'],
      ['4.37', 'PROVISIONAL PATENTS', 'patent', 'ON 2 OF THE COMPANY’S OWN 4 FINDINGS', AMBER.lit],
      ['4.38', 'DRUG PROGRAMS OF ITS OWN', 'tube', 'SINCE OCTOBER', AMBER.lit]],
    { title: ['4.32', 'READ THE TERMS'], ty: 160, y0: 250, dy: 100, x: 640, size: 30, out: SLIDE(-1) }),
    // 4.39 – 4.42 what the evidence says
    listShot('4.39', [
      ['4.40', 'THE LEADS ARE WORTH TESTING', 'check', null, GOLD.core],
      ['4.41', 'THE PROOF IS STILL MISSING', 'question', null, CYAN.body],
      ['generous', 'GENEROUS', 'people', 'AND GOOD BUSINESS · AT THE SAME TIME', AMBER.lit]],
    { title: ['4.39', 'WHAT THE EVIDENCE SAYS'], y0: 330, dy: 130, x: 640, size: 34, out: SLIDE(-1), els: [IC('4.39', 'magnifier', 960, 500, 200, { col: GOLD.lit, to: '4.40' })] }),
    // 4.43 the question behind the fourth lock
    doorShot('4.43', { c0: LOCKCAM(3, 1.45), hi: 3, cam: [['4.43', K.LOCKX + 60, 620, 1.5, 2.6]], out: SLIDE(-1) }),
    // 4.44 mid-roll 5: if checking is the new bottleneck, who gets to do the checking? (hard cut)
    questionShot('4.44', { warm: ['checking?'], w: 1250, size: 72 }),
  ];
}
