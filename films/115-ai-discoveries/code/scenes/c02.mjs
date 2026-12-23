// Film 115 · ACT 1 · THE FIRST LOCK: THE TITLE (1.03 – 1.68). The doctorate → Pavel Rabtsevich (agents, 126,000+ stars, a candidate, a
// three-day year, his doubt, his rule) → mid-roll 1 (hard cut) → "the research was mine" → mathematics (the sausage conjecture, a 116-page
// machine proof nobody read) → Bloom → problems falling → the Maya site → lock 1 opens → three habits → mid-roll 2 (hard cut).
import * as K from '../lib/f115_kit.mjs';
import { doorShot, LOCKCAM, listShot, questionShot, nameShot, versus, grid270 } from './common.mjs';
const { P, GOLD, AMBER, CYAN, INK, PAPER, clamp, lerp, sineIO, on, live, at, shot, TX, SB, BG, NM, IC, STP, FIG, LN, STK, BOX, DISC, SAY, FN, NAME, night, PULL, PORT, IRIS, SLIDE, CUT, mrPre } = K;
const ROOM_P = (screen) => (ctx, t, s) => K.room(ctx, t, { who: 'person', youX: 600, screen });

export default function () {
  return [
    // 1.03 would anyone take you seriously without a doctorate?
    shot({ id: '1.03', type: 'E', bg: night([960, 450, 900, .45]),
      els: [IC('1.03', 'cap', 900, 430, 300, { col: P.cream }), IC('seriously', 'question', 1180, 360, 170, { bob: 1 }), SB('doctorate', 'WITHOUT A DOCTORATE?', 700, { size: 26, col: P.cream })],
      out: SLIDE(-1) }),
    // 1.04 – 1.05 stay with the product manager: Pavel Rabtsevich
    shot({ id: '1.04', type: 'S', cam: [['1.05', 960, 500, 1.05]],
      bg: ROOM_P((c, x, y, w, h, tt) => K.sky(c, tt, { scan: 1 })),
      els: [K.NAME('1.05', 'Pavel Rabtsevich', 'PRODUCT MANAGER · SPAIN', { y: 210, size: 74 })],
      out: PORT(K.SCREEN) }),
    // 1.06 several machines at the public archive of a NASA space telescope
    shot({ id: '1.06', type: 'E', bg: night([1200, 420, 900, .45]),
      els: [FIG('several machines', 'agent', 380, 760, 230), FIG('several machines', 'agent', 560, 780, 250, { d: .8 }), FIG('several machines', 'agent', 740, 760, 230, { d: 1.1 }),
        LN('public archive', [820, 520, 1110, 430], { col: CYAN.body, dash: [8, 10] }), IC('NASA', 'telescope', 1340, 400, 300, { col: P.cream }),
        TX('space telescope', 'NASA SPACE TELESCOPE', 640, { x: 1340, size: 26 }), SB('public archive', 'PUBLIC ARCHIVE', 680, { x: 1340, size: 22 })],
      out: PORT([1190, 250, 300, 300]) }),
    // 1.07 – 1.10 more than 126,000 stars; machines write, run, check each other; a candidate; a year of about three days
    shot({ id: '1.07', type: 'M', cam: [['1.10', ...K.CAND, 1.7, 2.4]],
      bg: (ctx, t, s) => K.sky(ctx, t, { scan: live(t, s, '1.07', '1.09'), box: [220, 170, 1700, 320], cand: on(t, s, '1.09') }),
      els: [NM('1.07', 126000, 470, { suf: '+', size: 170, to: '1.08' }), SB('1.07', 'STARS', 540, { size: 26, col: P.cream, to: '1.08' }),
        DISC('wrote the code', 560, 640, 34, { to: '1.09' }), TX('wrote the code', 'WRITE', 720, { x: 560, size: 24, to: '1.09' }),
        DISC('ran it', 960, 640, 34, { to: '1.09' }), TX('ran it', 'RUN', 720, { x: 960, size: 24, to: '1.09' }),
        DISC('checked', 1360, 640, 34, { to: '1.09' }), TX('checked', 'CHECK EACH OTHER', 720, { x: 1360, size: 24, to: '1.09' }),
        TX('1.09', 'A CANDIDATE', 300, { x: K.CAND[0], size: 26, col: GOLD.core, to: '1.10' }),
        FN('1.10', (ctx, t, u) => K.orbit(ctx, t, u, { x: K.CAND[0], y: K.CAND[1], r: 130 })), TX('three days', '1 YEAR ≈ 3 DAYS', 500, { x: K.CAND[0], size: 22, col: GOLD.core })],
      out: SLIDE(-1) }),
    // 1.11 what separates a scientist from a lucky guesser
    shot({ id: '1.11', type: 'E', bg: night([960, 450, 900, .42]),
      els: [...versus('1.11', ['1.11', 'magnifier', 'SCIENTIST', '', GOLD.lit], ['lucky guesser', 'dice', 'LUCKY GUESSER', '', P.cream], { sign: ['lucky guesser', '≠'] })],
      out: SLIDE(-1) }),
    // 1.12 – 1.13 he doubted his own result; the plain label on it
    shot({ id: '1.12', type: 'E', bg: night([700, 470, 900, .42]),
      els: [FN('1.12', (ctx, t, u, s) => K.entryCard(ctx, t, { x: 560, y: 470, w: 400, h: 500, u, icon: 'planet', title: 'Candidate', head: 'RABTSEVICH · PUBLISHED', status: on(t, s, '1.13') > 0 ? 'NOT CONFIRMED' : '', su: on(t, s, '1.13'), scol: AMBER.shade })),
        IC('doubted', 'question', 860, 260, 120, { bob: 1 }), SAY('1.13', { from: 'not statistically', x: 900, y: 470, w: 880, size: 56, al: 'left', q: true })],
      out: SLIDE(-1) }),
    // 1.14 – 1.15 his rule: models agreeing with each other isn't evidence
    shot({ id: '1.14', type: 'E', bg: night([960, 400, 900, .42]),
      els: [TX('1.14', 'HIS RULE', 190, { size: 28 }), IC('1.14', 'person', 330, 440, 160, { col: AMBER.lit }), DISC('1.15', 700, 330, 46), DISC('agreeing', 960, 330, 46), DISC('each other', 1220, 330, 46),
        IC('agreeing', 'check', 700, 230, 60, { col: CYAN.body }), IC('agreeing', 'check', 960, 230, 60, { col: CYAN.body }), IC('each other', 'check', 1220, 230, 60, { col: CYAN.body }),
        SAY('1.15', { y: 600, size: 66, q: true, w: 1300 })],
      out: SLIDE(-1) }),
    // 1.16 – 1.18 the telescope looks again this autumn; no answer yet; a Yale astronomer: teamwork of human and machine
    shot({ id: '1.16', type: 'E', bg: night([960, 450, 900, .42]),
      els: [TX('1.16', 'THIS AUTUMN', 190, { size: 28, to: '1.18' }), IC('telescope', 'telescope', 760, 450, 300, { col: P.cream, to: '1.18', rot: -.1 }), IC('that star', 'star', 1240, 300, 100, { col: GOLD.lit, to: '1.18' }),
        LN('look at that star', [880, 360, 1180, 310], { col: GOLD.lit, dash: [8, 10], head: false, to: '1.18' }),
        FN('1.17', (ctx, t, u) => K.hourglass(ctx, 1240, 560, 170, t, { u, flow: .5 + .1 * Math.sin(t * .3) }), { to: '1.18' }), SB('not in yet', 'NOT IN YET', 690, { x: 1240, size: 22, to: '1.18' }),
        IC('1.18', 'person', 800, 450, 220, { col: AMBER.lit }), DISC('1.18', 1120, 450, 64), LN('teamwork', [880, 450, 1040, 450], { col: GOLD.lit, head: false }), TX('teamwork', 'HUMAN + MACHINE', 680, { size: 30 }), SB('Yale', 'AN ASTRONOMER AT YALE', 730, { size: 22 })],
      out: SLIDE(-1) }),
    // 1.19 MID-ROLL 1: and if the planet turns out to be real, whose discovery is it? (HARD cut)
    questionShot('1.19', { els: [IC('whose', 'planet', 960, 250, 140, { col: GOLD.lit })] }),
    // 1.20 – 1.24 his answer: the research was mine (question, plan, rules, computing, decisions); machines searched; the question was his
    shot({ id: '1.20', type: 'E', pre: mrPre('1.20', 1), bg: night([700, 470, 1000, .42]),
      els: [TX('1.20', 'HIS ANSWER', 190, { x: 600, size: 28 }), IC('1.20', 'person', 1420, 330, 200, { col: AMBER.lit, to: '1.22' }), BG('research', '“The research itself was mine.”', 600, { x: 1420, size: 50, to: '1.22' }),
        ...[['the question', 'THE QUESTION'], ['the plan', 'THE PLAN'], ['the rules', 'THE RULES'], ['the computing', 'THE COMPUTING'], ['the decisions', 'THE DECISIONS'], ['what to publish', 'WHAT TO PUBLISH']].flatMap(([a, s], i) => [IC(a, 'check', 380, 270 + i * 82, 44, { col: AMBER.lit, lw: 9 }), TX(a, s, 282 + i * 82, { x: 430, al: 'left', size: 28, col: P.cream })]),
        DISC(['1.22', .45], 1300, 330, 40), DISC('searching', 1420, 330, 40), DISC('searching', 1540, 330, 40), TX('searching', 'MACHINES: THE SEARCHING', 430, { x: 1420, size: 24, col: CYAN.body }),
        IC('1.23', 'question', 1420, 610, 130, { bob: 1 }), TX('1.23', 'THE QUESTION: HIS', 730, { x: 1420, size: 24, col: AMBER.lit }), FIG('1.24', 'you', 1700, 830, 230, { dir: -1, look: .3 })],
      out: SLIDE(-1) }),
    // 1.25 – 1.27 a planet can wait for a telescope; mathematics is harsher: proven, or nothing
    shot({ id: '1.25', type: 'E', bg: night([960, 450, 900, .42]),
      els: [IC('1.25', 'planet', 500, 310, 170, { col: GOLD.lit, to: '1.27' }), IC('telescope', 'telescope', 720, 330, 160, { col: P.cream, to: '1.27' }), SB('wait', 'CAN WAIT', 460, { x: 610, to: '1.27' }),
        BOX('1.26', [880, 220, 760, 300], { fa: .8 }), FN('1.26', (ctx, t, u) => { ctx.save(); ctx.globalAlpha *= u; const fs = ['∑ 1/n² = π²/6', 'a² + b² = c²', '∀ε ∃δ …']; fs.forEach((f, i) => K.T(ctx, f, 940, 300 + i * 70, { size: 44, serif: true, col: P.cream })); ctx.restore(); }), TX('1.26', 'MATHEMATICS', 570, { x: 1260, size: 26 }),
        IC('proven', 'check', 700, 700, 90, { col: GOLD.core }), TX('proven', 'PROVEN', 790, { x: 700, size: 26 }), IC('nothing', 'cross', 1220, 700, 80, { col: AMBER.lit }), TX('nothing', 'OR NOTHING', 790, { x: 1220, size: 26, col: AMBER.lit })],
      out: SLIDE(-1) }),
    // 1.28 – 1.34 a puzzle from 1975: the sausage conjecture; balls packed tightly; in higher dimensions a straight row; part proven, rest open
    shot({ id: '1.28', type: 'E', bg: night([960, 470, 900, .45]),
      els: [TX('1.28', 'A PUZZLE FROM', 150, { size: 26, to: '1.30' }), BG('nineteen seventy-five', '1975', 310, { size: 120, to: '1.30' }), BG('1.29', 'The sausage conjecture', 420, { size: 76, to: '1.30' }),
        FN(['1.30', .45], (ctx, t, u, s) => K.balls(ctx, t, { u, m: on(t, s, '1.31', 1.6), skin: on(t, s, '1.32'), half: on(t, s, '1.33'), open: on(t, s, '1.34') })),
        TX(['1.30', .4], 'PACK BALLS AS TIGHTLY AS POSSIBLE', 230, { size: 26, to: '1.31' }), TX('higher dimensions', 'HIGHER DIMENSIONS: A STRAIGHT ROW?', 230, { size: 26, to: '1.32' }), BG(['1.32', .4], 'A sausage.', 250, { size: 80, to: '1.33' }),
        TX('1.33', 'PROVEN', 640, { x: 750, size: 28, col: GOLD.core }), TX('1.34', 'OPEN', 640, { x: 1270, size: 28, col: AMBER.lit })],
      out: SLIDE(-1) }),
    // 1.35 – 1.36 Rory Stolzenberg pointed a machine at it; not a mathematician, he says
    nameShot('1.35', 'Rory Stolzenberg', 'POINTED A MACHINE AT IT', { y: 600, els: [DISC('1.35', 960, 300, 70), TX('1.36', '“NOT A MATHEMATICIAN”', 760, { size: 26, col: P.cream })], out: SLIDE(-1) }),
    // 1.37 – 1.42 a proof of 116 pages; a second program checked every step: passed; his fine print: not verified; no human has checked it
    // gentle push only: at 1.12 the last line sat in the subtitle band and the empty chair (right) left the frame; the chair stands left
    shot({ id: '1.37', type: 'M', cam: [['1.40', 960, 470, 1.04, 2]],
      bg: (ctx, t, s) => { K.ground(ctx, t, { glow: [800, 500, 900, .45] }); K.pages(ctx, t, { n: on(t, s, '1.37', 4), check: on(t, s, '1.39', 3), chair: on(t, s, '1.42'), cx: 330 }); },
      els: [TX('1.37', 'A FEW MONTHS · UNDER HIS DIRECTION', 250, { x: 1360, size: 22 }), NM('1.38', 116, 400, { x: 1360, suf: ' pages', size: 110 }),
        K.STP('it passed', 'PASSED', 1360, 520, { size: 40 }), SB('1.39', 'A SECOND PROGRAM CHECKED EVERY STEP', 600, { x: 1360, size: 20 }),
        IC('1.40', 'magnifier', 1000, 300, 120, { col: GOLD.core }), TX('1.41', 'HE HAS NOT VERIFIED THE MATHEMATICS', 690, { x: 1360, size: 24, col: AMBER.lit }),
        TX('1.42', 'NO HUMAN MATHEMATICIAN HAS CHECKED IT', 760, { x: 1360, size: 24, col: AMBER.lit })],
      out: SLIDE(-1) }),
    // 1.43 – 1.45 the new trouble: Thomas Bloom warned about long machine-written papers: no human is going to read them
    shot({ id: '1.43', type: 'M', bg: night([960, 470, 900, .42]),
      els: [FN('1.43', (ctx, t, u) => { ctx.save(); ctx.globalAlpha *= u; K.pages(ctx, t, { n: clamp(u * 1.2), x: 480, y: 820 }); ctx.restore(); }), TX('1.43', 'THE NEW TROUBLE', 190, { x: 480, size: 26 }),
        K.NAME('1.44', 'Thomas Bloom', 'RUNS A WEBSITE OF FAMOUS OPEN MATH PROBLEMS', { x: 1300, y: 330, size: 70 }),
        SAY('1.45', { x: 1300, y: 600, w: 860, size: 50, q: true })],
      out: SLIDE(-1) }),
    // 1.46 – 1.48 still the lock gives way: famous problems fall (open → solved), mostly to hobbyists and undergraduates
    shot({ id: '1.46', type: 'E', bg: night([960, 450, 1000, .42]),
      els: [FN('1.46', (ctx, t, u, s) => { ctx.save(); ctx.globalAlpha *= u * (1 - on(t, s, '1.47', .6)); K.padlock(ctx, 960, 470, 220, t, { icon: 'cap', pick: 1, open: .25 * on(t, s, 'giving way', 1.5) }); ctx.restore(); }), TX('1.46', 'LOCK 1', 690, { size: 28, to: '1.47' }),
        grid270('1.47', (i, t, s) => { const k = (t - s.r('1.47')) * 9 - ((i * 37) % 120); return k > 0 ? [GOLD.core, clamp(k / 3), 0] : [INK.sub, .3, 0]; }, { y: 250, c: 26, g: 7 }),
        TX('1.47', 'FAMOUS OPEN PROBLEMS · SOLVED THIS YEAR', 210, { size: 24 }),
        FIG('hobbyists', 'person', 520, 830, 150, { pose: 'hold' }), FIG('hobbyists', 'person', 680, 840, 160, { pose: 'stand', dir: -1, d: .9 }), FIG('undergraduates', 'person', 1240, 840, 160, { pose: 'hold', d: .8 }), FIG('undergraduates', 'person', 1400, 830, 150, { dir: -1 }),
        TX('hobbyists', 'HOBBYISTS · UNDERGRADUATES', 690, { size: 30, col: AMBER.lit }), SB('anyone can use', 'WITH MODELS ANYONE CAN USE', 735, { size: 22 })],
      out: SLIDE(-1) }),
    // 1.49 – 1.50 why keep any lock at all? because of November
    shot({ id: '1.49', type: 'E', bg: night([960, 450, 900, .42]),
      els: [FN('1.49', (ctx, t, u) => K.padlock(ctx, 760, 450, 200, t, { a: u, icon: 'cap' })), IC('at all', 'question', 1000, 330, 120, { bob: 1 }), IC('1.50', 'calendar', 1300, 450, 180, { col: P.cream }), TX('November', 'NOVEMBER', 620, { x: 1300, size: 30 })],
      out: SLIDE(-1) }),
    // 1.51 – 1.57 dozens of machines on NASA laser scans; a "new" Maya site: real, but not new (published the year before); "this is why peer review exists"
    shot({ id: '1.51', type: 'M', cam: [['1.55', 1000, 540, 1.04, 2]],   // (centre 470 put BUT NOT NEW into the subtitle band)
      bg: (ctx, t, s) => { K.ground(ctx, t, { glow: [800, 470, 900, .4] }); K.maya(ctx, t, { scan: live(t, s, '1.51', '1.53'), site: on(t, s, '1.52', 1.5), old: on(t, s, '1.55') }); },
      els: [TX('laser scans', 'NASA LASER SCANS · DOZENS OF MACHINES', 130, { size: 22 }), K.STP('1.52', 'NEW MAYA SITE?', 760, 250, { size: 34, to: '1.54' }),
        IC('1.53', 'check', 1450, 200, 70, { col: GOLD.core, to: '1.55' }), TX('1.53', 'REAL', 270, { x: 1450, size: 28, to: '1.55' }),
        TX('1.54', 'BUT NOT NEW', 820, { x: 760, size: 30, col: AMBER.lit }), SAY('1.57', { x: 1450, y: 700, w: 640, size: 44, q: true })],
      out: SLIDE(-1) }),
    // 1.58 – 1.59 so is the first lock open? Yes.
    doorShot('1.58', { c0: LOCKCAM(0, 1.6), hi: 0, labels: 1, out: SLIDE(-1) }),
    // 1.60 – 1.65 what the careful ones have in common: a question of their own · data anyone can get · a check from outside → science, no title
    listShot('1.60', [['1.61', 'A QUESTION OF THEIR OWN', 'question', '', AMBER.lit], ['1.62', 'DATA THAT ANYONE CAN GET', 'dna', ''], ['1.63', 'A CHECK FROM OUTSIDE', 'people', '']],
      { title: ['1.60', 'WHAT THE CAREFUL ONES HAVE IN COMMON'], x: 640, y0: 330, dy: 120, size: 36,
        els: [BG('1.64', 'This is science.', 760, { x: 960, size: 70, to: '1.65' }), IC('1.65', 'cap', 1500, 430, 180, { col: P.cream }), STK('1.65', [1400, 450, 200]), TX('1.65', 'NO TITLE REQUIRED', 600, { x: 1500, size: 24 })],
        out: SLIDE(-1) }),
    // 1.66 – 1.67 one lock open; but one person with one question is a trickle
    doorShot('1.66', { c0: [900, 540, 1.04], hi: -1, labels: 1, you: (t, s) => on(t, s, '1.67'), youX: 300,
      els: [FN('trickle', (ctx, t, u) => { for (let i = 0; i < 6; i++) { const ph = (t * .6 + i / 6) % 1; K.halo(ctx, 440 + 10 * Math.sin(i), 640 + ph * 300, 8, .8 * u * Math.sin(Math.PI * ph), GOLD.base, GOLD.core); } }), TX('trickle', 'A TRICKLE', 560, { x: 440, size: 24 })],
      out: SLIDE(-1) }),
    // 1.68 MID-ROLL 2: what happens when thousands of machines go searching at once? (HARD cut)
    questionShot('1.68', { type: 'M', bg: (ctx, t, s) => K.archive(ctx, t, { agents: on(t, s, 'thousands', 2), glow: .4 }), y: 300, size: 68, w: 1300, band: true }),
  ];
}
