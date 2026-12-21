// Film 115 · ACT 2 · THE SECOND LOCK: TIME (2.01 – 2.77). One gene = one doctorate → thousands of agents in the public DNA archives →
// genome gazing (stars) → 2,000,000+ leads → the catalog Claude Conjectures → the mornings feed (C3) → the switch to Model 7 (~200 of 270 in
// four weeks) → THE CURVE again (leitbild → chart: exponential, ~50×, 1 agent ≈ 2 months vs 100 agents in a day; it counts leads) →
// conjecture machines (ideas cheap, checking not) → Tao (C11) → the catalog online, up to $100 million → lock 2 opens → mid-roll 3.
import * as K from '../lib/f115_kit.mjs';
import { doorShot, LOCKCAM, listShot, questionShot, nameShot, quoteShot, versus, grid270, toClip } from './common.mjs';
const { P, GOLD, AMBER, CYAN, INK, PAPER, clamp, lerp, sineIO, on, live, at, shot, TX, SB, BG, NM, IC, STP, FIG, LN, STK, BOX, DISC, SAY, FN, night, PULL, PORT, IRIS, SLIDE, CUT, mrPre, DOT } = K;

export default function () {
  return [
    // 2.01 – 2.02 the second lock: time
    doorShot('2.01', { pre: mrPre('2.01', 2), c0: LOCKCAM(1, 1.7), hi: 1, out: SLIDE(-1) }),
    // 2.03 – 2.04 discovery was slow. How slow?
    shot({ id: '2.03', type: 'E', bg: night([960, 460, 900, .45]),
      els: [FN('2.03', (ctx, t, u) => K.hourglass(ctx, 960, 450, 340, t, { u, flow: .25 + .02 * Math.sin(t * .2) })), TX('slow', 'DISCOVERY WAS SLOW', 760, { size: 28 }), IC('2.04', 'question', 1240, 360, 150, { bob: 1 })],
      out: SLIDE(-1) }),
    // 2.05 lead-in: a biologist at Anthropic names the old price of a single answer
    nameShot('2.05', 'Peter Yoon', 'BIOLOGIST · ANTHROPIC', { icon: 'dna', els: [SB('price', 'THE OLD PRICE OF ONE ANSWER', 740, { size: 22 })], out: toClip([720, 360, 480]) }),
    // C1e the ERSATZ quote card (clip mode: scenes/clips115.mjs)
    quoteShot('C1e', 'Peter Yoon', 'BIOLOGIST, ANTHROPIC', 'ANTHROPIC PODCAST · 11 DEC 2026', { warm: ['phd.', 'gene."', 'gene.”'], out: SLIDE(-1) }),
    // 2.08 – 2.11 one gene = one doctorate: the exchange rate; this autumn the company set out to break it
    shot({ id: '2.08', type: 'E', bg: night([960, 460, 900, .45]),
      els: [IC('2.08', 'dna', 620, 420, 220, { col: GOLD.lit }), TX('2.08', 'ONE GENE', 620, { x: 620, size: 30 }),
        BG('2.09', '=', 450, { size: 140, to: '2.11' }), IC('2.09', 'cap', 1300, 420, 220, { col: P.cream }), TX('2.09', 'ONE DOCTORATE', 620, { x: 1300, size: 30 }), SB('2.09', '5–6 YEARS', 665, { x: 1300, size: 22 }),
        TX('2.10', 'THE EXCHANGE RATE', 220, { size: 28 }), BG('2.11', '≠', 450, { size: 140, warm: .9 }), SB('break', 'THIS AUTUMN: BREAK THE RATE', 780, { size: 22, col: GOLD.lit })],
      out: SLIDE(-1) }),
    // 2.12 teams of thousands of agents into public DNA archives
    shot({ id: '2.12', type: 'M', cam: [['2.13', 1380, 560, 1.6, 2.2]],
      bg: (ctx, t, s) => K.archive(ctx, t, { agents: on(t, s, '2.12', 2.5), glow: .35, plate: 'PUBLIC DNA ARCHIVES', plateU: on(t, s, 'archives') }),
      els: [TX('thousands', 'THOUSANDS OF CLAUDE AGENTS', 280, { size: 28, to: '2.13' }), K.BOX('2.13', [1150, 318, 460, 96], { fa: .78, ea: .2 }), TX('2.13', 'AN AGENT = A COPY OF THE MODEL', 360, { x: 1380, size: 20 }), SB('on its own', 'THAT WORKS ON ITS OWN', 392, { x: 1380, size: 16, col: P.cream })],
      out: SLIDE(-1) }),
    // 2.14 their brief: anything novel, unusual, unprecedented
    shot({ id: '2.14', type: 'E', bg: night([960, 460, 900, .42]),
      els: [FN('2.14', (ctx, t, u) => K.entryCard(ctx, t, { x: 520, y: 470, w: 360, h: 440, u, icon: 'page', head: 'THE BRIEF', title: '' })), SAY('2.14', { from: 'anything', x: 1250, y: 470, w: 900, size: 62, q: true })],
      out: IRIS(520, 420, 60) }),
    // 2.15 – 2.18 genome gazing: no specialist software; raw DNA, long stretches, patterns; like constellations in the stars
    shot({ id: '2.15', type: 'M', push: .04,
      bg: (ctx, t, s) => K.dna(ctx, t, { letters: on(t, s, '2.17'), scan: on(t, s, '2.17'), stars: on(t, s, 'constellations', 2.2) }),
      els: [BG('2.15', 'Genome gazing', 190, { size: 76, to: '2.18' }), IC('2.16', 'laptop', 1560, 760, 110, { col: P.cream, to: '2.17' }), STK('2.16', [1490, 770, 140], { to: '2.17' }), SB('2.16', 'NO SPECIALIST SOFTWARE', 840, { x: 1560, to: '2.17' }),
        TX('raw DNA', 'RAW DNA · LONG STRETCHES · PATTERNS', 800, { size: 24, to: '2.18' }), TX('constellations', 'LIKE CONSTELLATIONS IN THE STARS', 800, { size: 26 })],
      out: SLIDE(-1) }),
    // 2.19 – 2.23 under three months: 2,000,000+ leads; tens of thousands to a human; a public catalog: Claude Conjectures; a careful guess
    shot({ id: '2.19', type: 'E', bg: night([960, 460, 1000, .45]),
      els: [TX('2.19', 'IN UNDER THREE MONTHS', 200, { size: 28, to: '2.21' }), NM('two million', 2000000, 330, { suf: '+', size: 150, to: '2.21' }), SB('leads', 'LEADS', 400, { size: 24, to: '2.21' }),
        DISC('machines', 760, 620, 36, { to: '2.20' }), DISC('machines', 960, 620, 36, { to: '2.20' }), DISC('machines', 1160, 620, 36, { to: '2.20' }),
        FN('raised', (ctx, t, u) => { for (let i = 0; i < 36; i++) { const ph = (t * .45 + i / 36 + (i % 3) * .11) % 1, x = [760, 960, 1160][i % 3] + 26 * Math.sin(i * 2.3 + ph * 3), y = lerp(585, 430, ph); K.halo(ctx, x, y, 7, .75 * u * Math.sin(Math.PI * ph), GOLD.base, GOLD.core); } }, { to: '2.20' }),
        FN(['2.20', .45], (ctx, t, u, s) => { ctx.save(); ctx.globalAlpha *= u * (1 - on(t, s, '2.21', .5)); ctx.strokeStyle = K.rgba(P.cream, .5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(560, 470); ctx.lineTo(1360, 470); ctx.lineTo(1010, 700); ctx.lineTo(910, 700); ctx.closePath(); ctx.stroke(); for (let i = 0; i < 24; i++) { const ph = (t * .5 + i / 24) % 1, x = lerp(600 + (i * 53) % 720, 960, ph), y = lerp(480, 740, ph); K.halo(ctx, x, y, 8, .7 * Math.sin(Math.PI * ph), GOLD.base, GOLD.core); } ctx.restore(); }),
        FIG('to a human', 'person', 960, 860, 140, { pose: 'hold', to: '2.21' }), TX('tens of thousands', 'TENS OF THOUSANDS · TO A HUMAN', 780, { x: 1400, size: 22, to: '2.21' }),
        grid270('2.21', () => [GOLD.base, .55, 0], { y: 300, c: 30, g: 7 }), TX('2.21', 'A FIRST SELECTION · PUBLIC', 250, { size: 24 }),
        BG('2.22', 'Claude Conjectures', 760, { size: 80 }), SB('2.23', 'CONJECTURE = A CAREFUL GUESS · STILL TO BE TESTED', 820, { size: 22, col: P.cream })],
      out: SLIDE(-1) }),
    // 2.24 – 2.25 how much is that? the biologists: a handful of comparably strong ideas in a year
    shot({ id: '2.24', type: 'E', bg: night([960, 460, 900, .42]),
      els: [IC('2.24', 'question', 960, 420, 220, { bob: 1, to: '2.25' }),
        FN('2.25', (ctx, t, u) => { for (let i = 0; i < 4; i++) { const k = clamp(u * 4 - i); ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = K.mixHex(PAPER.edge, GOLD.lit, .5); ctx.fillRect(460 + i * 70, 470, 54, 50); ctx.restore(); } }), TX('handful', 'A HANDFUL · PER YEAR', 600, { x: 560, size: 26 }),
        SAY('2.25', { from: 'lucky', x: 1280, y: 470, w: 760, size: 52, q: true })],
      out: SLIDE(-1) }),
    // 2.26 lead-in: the head of that team describes his mornings
    nameShot('2.26', 'Eric Kauderer-Abrams', 'HEAD OF BIOLOGY · ANTHROPIC', { icon: 'microscope', size: 80, out: toClip([720, 360, 480]) }),
    quoteShot('C3e', 'Eric Kauderer-Abrams', 'HEAD OF BIOLOGY, ANTHROPIC', 'ANTHROPIC PODCAST · 17 DEC 2026', { warm: ['hundreds'], out: SLIDE(-1) }),
    // 2.28 – 2.31 hundreds before breakfast; seventeen researchers sift; the company's own numbers, no outside review
    shot({ id: '2.28', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [grid270('2.28', (i, t) => [CYAN.body, .4 + .25 * Math.sin(i * 1.3 + t * 2), 0], { y: 200, c: 22, g: 6, to: '2.31' }),
        TX('2.28', 'HUNDREDS', 540, { x: 600, size: 30, to: '2.31' }), IC('breakfast', 'cup', 1320, 520, 110, { col: P.cream, to: '2.31' }), TX('breakfast', 'BEFORE BREAKFAST', 600, { x: 1320, size: 26, to: '2.31' }),
        FN('seventeen', (ctx, t, u) => { for (let i = 0; i < 17; i++) { const k = clamp(u * 17 - i); if (k > 0) K.person(ctx, 520 + i * 52, 820, 90, { a: k, pose: 'stand', dir: i % 2 ? 1 : -1, light: 1, back: .5 }); } }), TX('seventeen', '17 RESEARCHERS', 680, { x: 960, size: 26, col: AMBER.lit }),
        K.STP('2.31', 'THE COMPANY’S OWN NUMBERS', 960, 360, { size: 40 }), SB('no outsider', 'NO OUTSIDER HAS REVIEWED THE SELECTION', 460, { size: 22, col: P.cream })],
      out: SLIDE(-1) }),
    // 2.32 – 2.35 why so many, why now? the agents switched to the machine you cannot use: Model 7 (this channel covered it)
    shot({ id: '2.32', type: 'M', cam: [['2.34', 960, 540, 1.06, 2]],   // (1.1 at 470 put the plate and the line below it into the subtitle band)
      bg: (ctx, t, s) => { K.ground(ctx, t, { glow: [960, 470, 900, .4] }); K.glassCase(ctx, t, { u: on(t, s, 'switched', 1), lock: on(t, s, 'cannot use') }); },
      els: [SAY('2.32', { y: 470, size: 70, to: 'switched' }), FIG('switched', 'agent', 430, 820, 200, { dir: 1 }), FIG('switched', 'agent', 560, 840, 220, { dir: 1, d: .8 }), LN('switched', [640, 640, 760, 560], { col: CYAN.body, dash: [8, 8] }),
        BG('2.34', 'Model 7', 175, { size: 92 }), SB('2.35', 'THIS CHANNEL HAS COVERED IT BEFORE', 848, { size: 20 })],
      out: SLIDE(-1) }),
    // 2.36 of 270 entries, ~200 came in the four weeks after the switch
    shot({ id: '2.36', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [grid270('2.36', (i, t, s) => { const k = on(t, s, 'four weeks', 1.4); return i >= K.RECENT0 ? [GOLD.core, .25 + .65 * k, k * .3] : [INK.sub, .35, 0]; }, { y: 300 }),
        NM('two hundred and seventy', 270, 250, { x: 600, size: 90, suf: ' entries' }), NM('about two hundred', 200, 250, { x: 1350, size: 90, pre: '~' }),
        TX('four weeks', 'IN THE 4 WEEKS AFTER THE SWITCH TO MODEL 7', 800, { size: 26 })],
      out: PULL([700, 180, 520, 293]) }),
    // 2.37 THE LEITBILD again: remember the curve?
    shot({ id: '2.37', type: 'W', push: .05, bg: (ctx, t, s) => K.city(ctx, t, { u: 1, top: on(t, s, '2.37', 1.5), dots: 6 }),
      els: [BG('2.37', 'Remember the curve?', 330, { x: 640, size: 80, warm: .3 })],
      out: PORT([200, 120, 1500, 620]) }),
    // 2.38 – 2.44 here it is: the paper's chart, weakest to strongest; steeper each time; not straight: exponential; Model 7 at the top; ~50×
    shot({ id: '2.38', type: 'E', push: .03,
      bg: (ctx, t, s) => K.chart(ctx, t, { names: on(t, s, '2.38', 2.4), bars: 6 * on(t, s, ['2.38', .3], 4.5), curve: on(t, s, '2.40', 2.4), straight: live(t, s, '2.41', '2.43'), ex: on(t, s, '2.42'), top: on(t, s, '2.43'), x50: on(t, s, '2.44', 1.4) }),
      els: [SB('weakest', 'WEAKEST → STRONGEST', 860, { size: 20, to: '2.41' })],
      out: SLIDE(-1) }),
    // 2.45 one machine alone ≈ two months for what a hundred do in one day
    shot({ id: '2.45', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [DISC('single machine', 560, 420, 60), TX('two months', '≈ 2 MONTHS', 600, { x: 560, size: 40, col: GOLD.core }), SB('single machine', '1 MACHINE, ALONE', 650, { x: 560, size: 22 }),
        FN('a hundred', (ctx, t, u) => { for (let i = 0; i < 100; i++) { const k = clamp(u * 3 - (i % 10 + Math.floor(i / 10)) * .1); if (k <= 0) continue; const x = 1130 + (i % 10) * 44, y = 240 + Math.floor(i / 10) * 40; K.halo(ctx, x, y, 14, .5 * k, CYAN.deep, CYAN.body); ctx.fillStyle = K.rgba(CYAN.body, k); ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill(); } }),
        TX('one day', '1 DAY', 690, { x: 1330, size: 40, col: GOLD.core }), SB('a hundred', '100 MACHINES', 735, { x: 1330, size: 22 })],
      out: SLIDE(1) }),
    // 2.46 – 2.48 but read the label: it counts leads, not discoveries
    shot({ id: '2.46', type: 'E', cam: [['2.46', 700, 300, 1.25, 2]],
      // the zoom on the axis label would cut MODEL 7, ≈ 50× and the source line at the frame edge: they fade while the magnifier comes in
      bg: (ctx, t, s) => { const r = on(t, s, '2.46', 1.2); K.chart(ctx, t, { names: 1, bars: 6, curve: 1, top: 1 - r, x50: 1 - r, src: 1 - r, ex: 1, read: r, dim: on(t, s, '2.47') }); },
      els: [TX('2.47', 'IT COUNTS LEADS', 330, { x: 760, size: 30, col: GOLD.core }), TX('2.48', 'NOT DISCOVERIES', 390, { x: 760, size: 30, col: AMBER.lit })],
      out: SLIDE(-1) }),
    // 2.49 – 2.50 an essay: conjecture machines; ideas abundant and cheap
    shot({ id: '2.49', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [IC('2.49', 'page', 400, 430, 220, { col: P.cream }), SB('essay', 'AN ESSAY · THIS SUMMER', 600, { x: 400 }), BG('conjecture machines', 'Conjecture machines', 380, { x: 1150, size: 84 }),
        FN('2.50', (ctx, t, u) => { const r = K.prng(5); for (let i = 0; i < 60; i++) { const k = clamp(u * 60 / 1.5 - i * .6); if (k <= 0) continue; const x = 760 + r() * 800, y = 520 + r() * 200; ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = K.mixHex(PAPER.edge, GOLD.lit, r()); ctx.fillRect(x, y + (1 - k) * -40, 26, 24); ctx.restore(); } }),
        TX('abundant', 'ABUNDANT', 790, { x: 1000, size: 28 }), TX('cheap', 'CHEAP', 790, { x: 1350, size: 28 })],
      out: SLIDE(-1) }),
    // 2.51 – 2.55 to knock an idea down: something physical, a bench, trained hands; "costly and slow"; the paper: validation lags behind
    shot({ id: '2.51', type: 'M', cam: [['2.55', 1150, 470, 1.0, 1]],
      bg: (ctx, t, s) => K.bench(ctx, t, { u: on(t, s, '2.51'), hands: on(t, s, '2.53'), queue: on(t, s, '2.52', 3) }),
      els: [TX('physical', 'SOMETHING PHYSICAL', 220, { size: 28, to: '2.52' }), TX(['2.52', .4], 'A BENCH', 220, { size: 30, to: '2.53' }), TX(['2.53', .4], 'TRAINED HANDS', 220, { size: 30, to: '2.54' }),
        SAY('2.54', { from: 'costly', x: 1150, y: 220, size: 60, q: true, w: 900 }), SAY('2.55', { from: 'our experimental', x: 960, y: 760, size: 46, q: true, w: 1400, to: 'Ideas just' })],
      out: SLIDE(-1) }),
    // 2.56 – 2.57 ideas just got cheap; checking them did not
    shot({ id: '2.56', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [TX('2.56', 'IDEAS', 300, { x: 620, size: 34 }), BG('2.56', 'cheap', 450, { x: 620, size: 120, warm: .2 }), IC('2.56', 'coin', 620, 600, 80, { col: GOLD.lit }),
        TX('2.57', 'CHECKING', 300, { x: 1300, size: 34 }), BG('2.57', 'not', 450, { x: 1300, size: 120, warm: .9 }), IC('2.57', 'microscope', 1300, 620, 110, { col: P.cream })],
      out: SLIDE(-1) }),
    // 2.58 – 2.60 biology is not alone: hundreds of machine-written proofs this October; Terence Tao was reading them
    shot({ id: '2.58', type: 'M', bg: night([960, 460, 1000, .42]),
      els: [IC('2.58', 'dna', 760, 300, 140, { col: GOLD.lit, to: '2.59' }), BG('2.58', '+', 330, { size: 100, to: '2.59' }), IC('2.58', 'page', 1160, 300, 140, { col: P.cream, to: '2.59' }),
        FN('2.59', (ctx, t, u) => { ctx.save(); ctx.globalAlpha *= u; for (let k = 0; k < 3; k++) K.pages(ctx, t, { n: clamp(u * 1.5 - k * .25) * .6, x: 520 + k * 440, y: 860 }); ctx.restore(); }, { to: '2.60' }),
        TX('2.59', 'HUNDREDS OF MACHINE-WRITTEN PROOFS · OCTOBER', 220, { size: 24, to: '2.60' }),
        K.NAME('2.60', 'Terence Tao', 'MATHEMATICIAN', { y: 470, size: 92 })],
      out: toClip([720, 360, 480]) }),
    quoteShot('C11e', 'Terence Tao', 'MATHEMATICIAN', 'NUMBERPHILE · OCT 2026', { warm: ['scarcity', 'abundance.”', 'abundance."'], out: SLIDE(-1) }),
    // 2.63 – 2.66 from scarcity to abundance; the same shift; the company cannot test its own pile
    shot({ id: '2.63', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [FN('2.63', (ctx, t, u, s) => { const r = K.prng(9), n = Math.floor(lerp(1, 90, on(t, s, 'abundance', 1.6))); for (let i = 0; i < n; i++) { const x = i === 0 ? 960 : 560 + r() * 800, y = i === 0 ? 470 : 330 + r() * 300; ctx.fillStyle = K.mixHex(PAPER.edge, GOLD.lit, i === 0 ? 1 : r() * .6); ctx.fillRect(x - 14, y - 12, 28, 26); } }),
        TX('2.63', 'SCARCITY → ABUNDANCE', 220, { size: 30 }), SB('2.64', 'MATHEMATICS', 760, { size: 22, to: '2.65' }), SB(['2.65', .4], 'THE SAME SHIFT IN BIOLOGY', 760, { size: 22, to: '2.66' }),
        TX(['2.66', .4], 'IT CANNOT TEST ITS OWN PILE', 760, { size: 28, col: AMBER.lit })],
      out: PULL([500, 200, 920, 560]) }),
    // 2.67 – 2.68 so it put the catalog online, and offered up to $100 million to labs that test the entries
    shot({ id: '2.67', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [BOX('2.67', [500, 200, 920, 560], { fa: .85 }), FN('2.67', (ctx, t, u, s) => { ctx.save(); ctx.globalAlpha *= u * (1 - .7 * on(t, s, '2.68')); K.screenList(ctx, 500, 200, 920, 560, t, { scroll: .4 }); ctx.restore(); }), TX('online', 'ONLINE', 820, { size: 26 }),
        FN('2.68', (ctx, t, u) => { for (let k = 0; k < 5; k++) K.coins(ctx, 700 + k * 130, 740, 8 + k * 3, t, clamp(u * 2 - k * .2)); }),
        NM('hundred million', 100, 395, { pre: 'up to $', suf: ' million', size: 110 }), SB('willing to test', 'FOR LABORATORIES THAT TEST THE ENTRIES', 465, { size: 22, col: P.cream })],
      out: SLIDE(-1) }),
    // 2.69 – 2.71 the second lock is open; the waiting has not vanished: it moved from the idea to the test
    doorShot('2.69', { c0: LOCKCAM(1, 1.6), hi: 1, cam: [['2.70', 960, 540, 1.0, 2]],
      els: [FN('2.70', (ctx, t, u) => K.hourglass(ctx, 360, 470, 200, t, { u, flow: (t * .04) % 1 })), TX('2.71', 'IDEA', 760, { x: 230, size: 24 }), LN('2.71', [290, 752, 430, 752], { col: GOLD.lit }), TX('the test', 'TEST', 760, { x: 490, size: 24, col: GOLD.core })],
      out: SLIDE(-1) }),
    // 2.72 – 2.74 for you the starting line moved: a strong lead was rare; now 270 sit in a public list
    shot({ id: '2.72', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [LN('2.72', [200, 840, 1720, 840], { col: P.cream, head: false, lw: 3 }), FIG('2.72', 'you', 300, 840, 220, { dir: 1 }), TX('2.72', 'THE STARTING LINE', 800, { x: 620, size: 22 }),
        FN('2.73', (ctx, t, u) => { K.halo(ctx, 960, 420, 80, .6 * u, GOLD.base, GOLD.core); ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = GOLD.lit; ctx.fillRect(930, 392, 60, 56); ctx.restore(); }, { to: '2.74' }), SB('2.73', 'A STRONG LEAD: RARE', 520, { to: '2.74' }),
        grid270('2.74', () => [GOLD.base, .6, 0], { y: 290, c: 26, g: 7 }), NM('2.74', 270, 260, { size: 80, suf: ' in a public list' })],
      out: SLIDE(-1) }),
    // 2.75 – 2.76 two locks open; some of what is in that catalog sounds impossible
    doorShot('2.75', { c0: [900, 540, 1.04], hi: -1, labels: 1,
      els: [IC('2.76', 'question', 420, 420, 200, { bob: 1 }), SB('impossible', 'SOUNDS IMPOSSIBLE', 620, { x: 420, size: 22 })], out: SLIDE(-1) }),
    // 2.77 MID-ROLL 3: so what did the machines actually find? (HARD cut)
    questionShot('2.77', { type: 'M', bg: (ctx, t, s) => K.archive(ctx, t, { glow: 1, agents: .5 }), y: 300, size: 72, band: true }),
  ];
}
