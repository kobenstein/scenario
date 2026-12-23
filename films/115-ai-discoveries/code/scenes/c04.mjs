// Film 115 · ACT 3 · THE THIRD LOCK: THE TOOL (3.01 – 3.82). Free catalog, 15 billion proteins, a free account → open the catalog, pick one →
// four entries with a first lab test (Fridge scissors · the E. coli enzyme · coral scissors · the self-splicing protein) → the twist (3 of 4
// from older models, the six boldest from Model 7, untested) → stranger ideas (code words of 5/8/16 letters, shark smell genes, glued
// messages) → subscribe · course → 600 billion letters, the machines wander (sloths → hippos, C2) → 5 % → 95 % → lock 3 opens → mid-roll 4.
import * as K from '../lib/f115_kit.mjs';
import { doorShot, LOCKCAM, listShot, questionShot, nameShot, quoteShot, versus, grid270, toClip } from './common.mjs';
const { P, GOLD, AMBER, CYAN, INK, PAPER, clamp, lerp, sineIO, on, live, at, shot, TX, SB, BG, NM, IC, STP, FIG, LN, STK, BOX, DISC, SAY, FN, night, PULL, PORT, IRIS, SLIDE, CUT, mrPre } = K;
const card = (a, o) => FN(a, (ctx, t, u, s) => K.entryCard(ctx, t, { u, ...(typeof o === 'function' ? o(t, s) : o) }), { to: o.to });
// an entry shot: the card on the left, the facts rising on the right, each on its sentence
function entry(id, c, facts, o = {}) {
  return shot({ id, type: 'E', push: .03, bg: night([700, 470, 1000, .45]),
    els: [card(id, (t, s) => ({ x: 560, y: 470, w: 420, h: 540, icon: c.icon, title: c.title, status: c.st && on(t, s, c.st[0]) > 0 ? c.st[1] : '', su: c.st ? on(t, s, c.st[0]) : 0, scol: c.scol, glow: c.st ? on(t, s, c.st[0]) : 0 })),
      ...facts.flatMap(([a, txt, sub, col, icon], i) => [...(icon ? [IC(a, icon, 1000, 300 + i * 120 - 10, 64, { col: col || GOLD.lit, lw: 5 })] : []), TX(a, txt, 300 + i * 120, { x: 1060, al: 'left', size: 28, col: col || P.cream, sp: .12 }), ...(sub ? [SB(a, sub, 338 + i * 120, { x: 1060, al: 'left', size: 19 })] : [])]),
      ...(o.els || [])],
    out: o.out ?? SLIDE(-1) });
}
const STROKE = (ctx, x, y, w, k, col) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * k, y); ctx.stroke(); ctx.restore(); };

export default function () {
  return [
    // 3.01 – 3.02 the third lock: the tool
    doorShot('3.01', { pre: mrPre('3.01', 3), c0: LOCKCAM(2, 1.7), hi: 2, out: SLIDE(-1) }),
    // 3.03 – 3.05 knowing where to look and owning the instruments; for most people this lock never moved. Until now.
    shot({ id: '3.03', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [IC('3.03', 'map', 680, 400, 200, { col: P.cream }), TX('where to look', 'WHERE TO LOOK', 560, { x: 680, size: 26 }), IC('instruments', 'microscope', 1240, 400, 200, { col: P.cream }), TX('instruments', 'THE INSTRUMENTS', 560, { x: 1240, size: 26 }),
        FN('3.04', (ctx, t, u, s) => K.padlock(ctx, 960, 740, 110, t, { a: u, icon: 'microscope', open: .3 * on(t, s, '3.05', 1.2), glow: on(t, s, '3.05') })), SB('3.04', 'FOR MOST PEOPLE: NEVER MOVED', 830, { size: 20, to: '3.05' }), TX(['3.05', .45], 'UNTIL NOW', 840, { size: 26, col: GOLD.core })],
      out: SLIDE(-1) }),
    // 3.06 – 3.08 the catalog is free to read; a searchable library of 15 billion proteins; a free account is enough
    shot({ id: '3.06', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [card('3.06', { x: 460, y: 460, w: 340, h: 420, icon: 'page', title: 'The catalog', status: 'FREE TO READ' }),
        NM('fifteen billion', 15, 430, { x: 1080, size: 140, suf: ' billion' }), SB('proteins', 'PROTEINS · A SEARCHABLE LIBRARY', 500, { x: 1080, size: 22 }),
        IC('3.08', 'form', 1600, 420, 140, { col: P.cream }), TX('3.08', 'FREE ACCOUNT', 560, { x: 1600, size: 24, col: GOLD.core })],
      out: PULL(K.SCREEN) }),
    // 3.09 – 3.11 so open the catalog; as entries go by, pick one; no lab can test them all
    shot({ id: '3.09', type: 'S', cam: [['3.10', 960, 460, 1.2, 2.5]],
      bg: (ctx, t, s) => K.room(ctx, t, { screen: (c, x, y, w, h, tt) => K.screenList(c, x, y, w, h, tt, { scroll: .6 * (1 - on(tt, s, 'pick one', 1)), k: 3, pick: on(tt, s, 'pick one') }) }),
      els: [TX('3.11', 'NO LAB CAN TEST THEM ALL', 230, { size: 26 })],
      out: PORT([716, 412, 488, 30]) }),
    // 3.12 – 3.18 FRIDGE: molecular scissors hidden in viruses that attack bacteria; they aim a bit like CRISPR; the machine predicted how;
    // the first experiment worked; not shown in human cells
    entry('3.12', { icon: 'scissors', title: 'Fridge', st: ['3.17', 'FIRST EXPERIMENT WORKED'] }, [
      ['3.12', 'A KITCHEN WORD', '', GOLD.lit, 'fridge'], ['3.14', 'MOLECULAR SCISSORS', 'IN VIRUSES THAT ATTACK BACTERIA', P.cream, 'virus'], ['3.15', 'AIM A BIT LIKE CRISPR', 'THE GENE-EDITING TOOL', P.cream, 'dna'],
      ['3.16', 'THE MACHINE PREDICTED HOW', '', CYAN.body, 'agent'], ['3.18', 'NOT SHOWN IN HUMAN CELLS', '', AMBER.lit, 'cell']]),
    // 3.19 – 3.22 an enzyme from E. coli: a mystery for 50+ years; the machine's guess: it breaks down a piece of collagen; a first lab test backs it
    entry('3.19', { icon: 'bacterium', title: 'An E. coli enzyme', st: ['3.22', 'A FIRST LAB TEST BACKS IT'] }, [
      ['3.19', 'E. COLI', 'A BACTERIUM', GOLD.lit, 'bacterium'], ['3.20', 'ITS JOB: A MYSTERY', 'FOR MORE THAN 50 YEARS', P.cream, 'question'], ['3.21', 'BREAKS DOWN COLLAGEN', 'THE MACHINE’S GUESS', CYAN.body, 'agent']]),
    // 3.23 – 3.26 corals carry DNA scissors borrowed from bacteria (what for: unknown); a protein in sea slugs to brittle stars that cuts
    // a piece out of itself and stitches the ends: never described in animals
    entry('3.23', { icon: 'coral', title: 'Coral scissors', st: ['3.24', 'WHAT FOR: UNKNOWN'], scol: AMBER.shade }, [
      ['3.23', 'DNA SCISSORS IN CORALS', 'THEY LOOK BORROWED FROM BACTERIA', P.cream, 'scissors'], ['3.24', 'WHAT FOR?', 'STILL UNKNOWN', AMBER.lit, 'question']]),
    entry('3.25', { icon: 'brittle', title: 'Self-cutting protein', st: ['3.26', 'NEW IN ANIMALS'] }, [
      ['sea slugs', 'SEA SLUGS → BRITTLE STARS', '', P.cream, 'slug'], ['cuts a piece', 'CUTS A PIECE OUT OF ITSELF', 'AND STITCHES THE ENDS', P.cream, 'scissors'], ['3.26', 'NEVER DESCRIBED IN ANIMALS', '', GOLD.lit, 'star']]),
    // 3.27 – 3.31 those four have a first lab test; the twist: three of the four came from older models; the six boldest all from Model 7, untested
    shot({ id: '3.27', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [FN('3.27', (ctx, t, u, s) => {
        const old = on(t, s, '3.29', 1.4), ic = ['scissors', 'bacterium', 'coral', 'brittle'];
        for (let i = 0; i < 4; i++) { const isOld = i < 3, x = lerp(420 + i * 220, isOld ? 330 + i * 190 : 1000, old * (isOld ? 1 : .6)), y = lerp(330, isOld ? 520 : 330, old * (isOld ? 1 : 0));
          K.entryCard(ctx, t, { x, y, w: 170, h: 220, u: clamp(u * 4 - i), icon: ic[i], title: '', status: 'LAB ✓', glow: .6, head: ' ' }); }
        if (old > 0) { K.caps(ctx, 'OLDER, WEAKER MODELS', 520, 680, old, { size: 24, col: P.cream, align: 'center' }); }
      }), TX('3.27', 'A FIRST LAB TEST', 170, { size: 28, to: '3.28' }), TX(['3.28', .45], 'THE TWIST', 170, { size: 28, col: AMBER.lit, to: '3.30' }),
        FN('3.30', (ctx, t, u, s) => { for (let i = 0; i < 6; i++) { const x = 1240 + (i % 3) * 170, y = 330 + Math.floor(i / 3) * 220; K.entryCard(ctx, t, { x, y, w: 150, h: 190, u: clamp(u * 6 - i), icon: 'agent', title: '', head: ' ', status: '', scol: AMBER.shade }); } }), K.STP('3.31', 'UNTESTED', 1410, 445, { size: 40 }),
        TX('3.30', 'THE SIX BOLDEST · ALL MODEL 7', 680, { x: 1410, size: 24, col: CYAN.body })],
      out: SLIDE(-1) }),
    // 3.32 – 3.35 the lab is falling behind the machine; those four are the tame ones; the rest is untested, and stranger
    shot({ id: '3.32', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [FN('3.32', (ctx, t, u, s) => { const k = sineIO(clamp((t - s.a) / 2.2)); ctx.save(); ctx.globalAlpha *= u * (1 - on(t, s, '3.33', .6)); K.caps(ctx, 'THE MACHINE', 360, 360, 1, { size: 24, col: CYAN.body }); STROKE(ctx, 360, 390, 1200, .3 + .7 * k, K.rgba(CYAN.body, .9)); K.caps(ctx, 'THE LAB', 360, 520, 1, { size: 24, col: AMBER.lit }); STROKE(ctx, 360, 550, 1200, .2 + .08 * k, K.rgba(AMBER.lit, .9)); ctx.restore(); }),
        grid270('3.33', (i, t, s) => (K.FOUR.includes(i) ? [GOLD.core, 1, .6] : [INK.sub, .3 + .25 * on(t, s, '3.34'), 0]), { y: 280 }),
        TX('3.33', 'THE FOUR TAME ONES', 760, { x: 520, size: 24, col: GOLD.core }), TX('3.34', 'THE REST: UNTESTED', 760, { x: 1360, size: 24, col: P.cream }), TX('stranger', 'AND STRANGER', 820, { x: 1360, size: 24, col: AMBER.lit })],
      out: SLIDE(-1) }),
    // 3.36 – 3.37 life reads its code in words of three letters; in some viruses: five, eight, even sixteen letters?
    shot({ id: '3.36', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [FN('3.36', (ctx, t, u, s) => {
        const rows = [['3.36', 'ACG · TTA · GCA · TGC', 3], ['five', 'ACGTA · TTGCA', 5], ['eight', 'ACGTTGCA · TGCAATCG', 8], ['sixteen', 'ACGTTGCAGTCAATGC', 16]];
        rows.forEach(([a, str, n], i) => { const k = on(t, s, a, .8); if (k <= 0) return; K.T(ctx, str, 960, 330 + i * 120, { size: 48, weight: 600, col: i ? CYAN.core : GOLD.lit, align: 'center', spacing: .1, a: k }); K.caps(ctx, `${n} LETTERS`, 1560, 330 + i * 120, k, { size: 20, col: i ? CYAN.body : GOLD.lit, align: 'left' }); });
      }), TX('3.36', 'THE CODE OF LIFE · WORDS OF THREE', 200, { size: 26 }), SB('3.37', 'IN SOME VIRUSES · THE MACHINE SUSPECTS', 820, { size: 20, col: P.cream })],
      out: SLIDE(-1) }),
    // 3.38 – 3.40 sharks: a few dozen known smell genes; the machine suspects hundreds, maybe thousands more; a Chicago lab is testing it
    shot({ id: '3.38', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [IC('3.38', 'shark', 600, 420, 300, { col: P.cream, bob: 1 }), TX('3.38', 'A FEW DOZEN KNOWN SMELL GENES', 640, { x: 600, size: 24 }),
        TX('3.39', 'HUNDREDS, MAYBE THOUSANDS MORE?', 380, { x: 1330, size: 28, col: CYAN.body }), DISC('3.39', 1330, 260, 36),
        IC('3.40', 'microscope', 1330, 560, 120, { col: GOLD.lit }), TX('3.40', 'UNIVERSITY OF CHICAGO', 690, { x: 1330, size: 24 }), SB('testing', 'A LAB IS TESTING IT', 730, { x: 1330 })],
      out: SLIDE(-1) }),
    // 3.41 – 3.45 one idea close to your own body: after a virus attack our cells may glue broken messages back together; maybe autoimmune
    // disease (more speculative). An idea. Untested.
    shot({ id: '3.41', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [IC('3.41', 'cell', 760, 440, 320, { col: P.cream }), IC('virus attack', 'virus', 1080, 260, 110, { col: CYAN.body }),
        FN('glue', (ctx, t, u) => { const g = sineIO(clamp(u * 1.2)); ctx.save(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(640, 450); ctx.lineTo(740 - 30 * (1 - g), 450); ctx.moveTo(780 + 30 * (1 - g), 450); ctx.lineTo(880, 450); ctx.stroke(); ctx.restore(); if (g > .95) K.halo(ctx, 760, 450, 40, .8, GOLD.base, GOLD.core); }),
        TX('glue', 'BROKEN MESSAGES, GLUED BACK?', 700, { x: 760, size: 24 }), SB('3.43', 'EVEN MORE SPECULATIVE: AUTOIMMUNE DISEASE?', 760, { x: 760, size: 20, col: AMBER.lit }),
        BG('3.44', 'An idea.', 420, { x: 1400, size: 84 }), K.STP('3.45', 'UNTESTED', 1400, 560, { size: 40 })],
      out: PULL(K.SCREEN) }),
    // 3.46 – 3.47 which one did you pick? hold on to it
    shot({ id: '3.46', type: 'S', bg: (ctx, t, s) => K.room(ctx, t, { screen: (c, x, y, w, h, tt) => K.screenList(c, x, y, w, h, tt, { k: 3, pick: 1 }) }),
      els: [IC('3.46', 'question', 800, 200, 120, { bob: 1 }), TX('3.47', 'HOLD ON TO IT', 215, { x: 1080, size: 28, col: GOLD.core })],
      out: SLIDE(-1) }),
    // 3.48 – 3.50 none of this was locked away: the data was public all along: a door that opens for all of us
    doorShot('3.48', { c0: [1000, 540, 1.0], labels: 1, open: (t, s) => .18 * on(t, s, '3.50', 2),
      els: [TX('3.49', 'PUBLIC DATA', 220, { x: 330, size: 28 }), FN('3.50', (ctx, t, u) => { for (let i = 0; i < 7; i++) K.person(ctx, 250 + i * 60, 980, 150 + (i % 3) * 10, { a: u, pose: 'look', dir: 1, look: .3, light: 1, back: .9 }); })],
      out: SLIDE(-1) }),
    // 3.51 – 3.53 why this channel exists (calm) · subscribe
    shot({ id: '3.51', type: 'S', push: .03, bg: (ctx, t, s) => K.city(ctx, t, { u: 1, dots: 6, top: .4 }),
      els: [TX('3.51', 'THE GOOD TAKEOFF', 300, { x: 640, size: 30 }), SB('goes well', 'SO THAT SUPERINTELLIGENCE GOES WELL FOR EVERYBODY', 350, { x: 640, size: 20, col: P.cream }),
        FN('3.53', (ctx, t, u) => { ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(520, 410, 240, 56, 28); ctx.fill(); K.T(ctx, 'SUBSCRIBE', 640, 447, { size: 22, weight: 600, col: P.night0, align: 'center', spacing: .16 }); ctx.restore(); })],
      out: SLIDE(-1) }),
    // 3.54 – 3.56 how films like this are made · the waitlist in the pinned comment (calm)
    shot({ id: '3.54', type: 'S', bg: (ctx, t) => K.room(ctx, t, { screen: (c, x, y, w, h) => { c.fillStyle = K.rgba(GOLD.lit, .12); c.fillRect(x, y, w, h); K.T(c, 'WAITLIST', x + w / 2, y + h / 2 + 12, { size: 34, weight: 600, col: GOLD.lit, align: 'center', spacing: .2 }); } }),
      els: [TX('3.56', 'PINNED COMMENT', 230, { size: 26 })],
      out: SLIDE(-1) }),
    // 3.57 – 3.59 public data: why did no human see these things first? no person could read six hundred billion letters
    shot({ id: '3.57', type: 'M', push: .05,
      bg: (ctx, t, s) => K.dna(ctx, t, { letters: 1, amp: 120 + 60 * on(t, s, '3.59', 2) }),
      els: [TX('3.57', 'PUBLIC DATA', 200, { size: 28, to: '3.59' }), IC('3.58', 'question', 960, 470, 130, { to: '3.59' }),
        BOX('3.59', [560, 330, 800, 260], { fa: .75 }), NM('six hundred billion', 600, 470, { suf: ' billion', size: 120 }), SB('letters', 'LETTERS · NO PERSON COULD READ THEM', 540, { size: 22, col: P.cream })],
      out: SLIDE(-1) }),
    // 3.60 – 3.65 a second, odder reason: the machines wander; disprove a claim about sloths → strange antibodies in hippos; it had happened
    // before: that detour led to the team's first find
    shot({ id: '3.60', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [FN('3.61', (ctx, t, u) => { ctx.save(); ctx.strokeStyle = K.rgba(CYAN.body, .8); ctx.lineWidth = 4; ctx.setLineDash([10, 10]); ctx.beginPath(); const n = Math.floor(sineIO(u) * 120); for (let i = 0; i <= n; i++) { const x = 300 + i * 11, y = 470 + 120 * Math.sin(i * .09) * Math.sin(i * .021 + 1); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }, { d: 6 }),
        TX('3.60', 'A SECOND, ODDER REASON', 200, { size: 28, to: '3.61' }), TX(['3.61', .45], 'THE MACHINES WANDER', 200, { size: 28 }), DISC('3.60', 300, 470, 30), IC('sloths', 'sloth', 640, 300, 140, { col: P.cream }), SB('sloths', 'DISPROVE A CLAIM ABOUT SLOTHS', 400, { x: 640 }),
        IC('hippos', 'hippo', 1300, 640, 170, { col: GOLD.lit }), SB('hippos', 'STRANGE ANTIBODIES IN HIPPOS', 760, { x: 1300, col: P.cream }),
        TX('3.64', 'IT HAD HAPPENED BEFORE', 820, { x: 640, size: 22, col: P.cream, to: '3.65' }), FN('3.65', (ctx, t, u) => K.halo(ctx, 1300, 600, 200, .5 * u, GOLD.base, GOLD.core)), TX('3.65', 'THE DETOUR → THE TEAM’S FIRST FIND', 840, { x: 960, size: 24, col: GOLD.core })],
      out: SLIDE(-1) }),
    // 3.66 lead-in: its head tells it like this
    nameShot('3.66', 'Eric Kauderer-Abrams', 'HEAD OF BIOLOGY · ANTHROPIC', { icon: 'microscope', size: 80, out: toClip([720, 360, 480]) }),
    quoteShot('C2e', 'Eric Kauderer-Abrams', 'HEAD OF BIOLOGY, ANTHROPIC', 'ANTHROPIC PODCAST · 11 DEC 2026', { size: 52, warm: ['interesting.’”', 'interesting."', "interesting.'\""], out: SLIDE(-1) }),
    // 3.68 – 3.70 call it curiosity, but carefully: "in part by serendipity". Luck.
    shot({ id: '3.68', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [TX('3.68', 'CURIOSITY? CAREFULLY.', 220, { size: 28 }),
        FN('3.68', (ctx, t, u) => { const n = Math.floor(sineIO(u) * 100); let hx = 460, hy = 345; ctx.save(); ctx.strokeStyle = K.rgba(CYAN.body, .7); ctx.lineWidth = 4; ctx.setLineDash([10, 10]); ctx.beginPath(); for (let i = 0; i <= n; i++) { const x = 460 + i * 10, y = 345 + 48 * Math.sin(i * .13) * Math.sin(i * .037 + 1); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); hx = x; hy = y; } ctx.stroke(); ctx.restore(); K.machine(ctx, hx, hy, 26, t, { a: clamp(u * 4), think: .6, pupil: false }); }, { d: 5 }), SAY('3.69', { from: 'in part', y: 470, size: 70, q: true }), IC('3.70', 'dice', 960, 700, 120, { col: GOLD.lit }), TX('3.70', 'LUCK', 820, { size: 26 })],
      out: SLIDE(-1) }),
    // 3.71 – 3.73 repeated: older models found it maybe 5 % of the time, newer ones 95 %: luck became routine
    shot({ id: '3.71', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [FN('3.71', (ctx, t, u) => K.cells(ctx, t, { x: 380, y: 260, s: 34, gap: 6, u, k: 5 * clamp(u * 1.5), col: GOLD.lit })), NM('five percent', 5, 760, { x: 580, size: 90, suf: ' %' }), SB('older models', 'OLDER MODELS', 810, { x: 580 }),
        FN('3.72', (ctx, t, u) => K.cells(ctx, t, { x: 1140, y: 260, s: 34, gap: 6, u, k: 95 * sineIO(u), col: GOLD.core }), { d: 2.5 }), NM('3.72', 95, 760, { x: 1340, size: 90, suf: ' %' }), SB('3.72', 'NEWER MODELS', 810, { x: 1340 }),
        TX('3.73', 'LUCK HAD BECOME ROUTINE', 200, { size: 28, col: GOLD.core })],
      out: SLIDE(-1) }),
    // 3.74 – 3.79 the third lock gives way: public data, free tools; one catch: in-house models like Model 7 are not on offer; very few
    // outside scientists have access; three locks open
    doorShot('3.74', { c0: LOCKCAM(2, 1.6), hi: 2, cam: [['3.75', 960, 540, 1.0, 2]],
      els: [IC('3.75', 'dna', 300, 330, 100, { col: GOLD.lit }), TX('3.75', 'PUBLIC DATA', 420, { x: 300, size: 22 }), IC('free tools', 'microscope', 300, 560, 100, { col: GOLD.lit }), TX('free tools', 'FREE TOOLS', 650, { x: 300, size: 22 })],
      out: SLIDE(-1) }),
    shot({ id: '3.76', type: 'M', bg: (ctx, t, s) => { K.ground(ctx, t, { glow: [960, 470, 900, .4] }); K.glassCase(ctx, t, { lock: 1 }); },
      els: [TX('3.76', 'ONE CATCH', 170, { size: 28, to: '3.78' }), SB('3.77', 'IN-HOUSE MODELS · NOT ON OFFER', 860, { size: 20, col: P.cream }),
        FN('3.78', (ctx, t, u) => { for (let i = 0; i < 3; i++) K.person(ctx, 380 + i * 90, 830, 170, { a: u, pose: 'look', dir: 1, look: .3, light: 1, back: .6 }); for (let i = 0; i < 9; i++) K.person(ctx, 1380 + i * 55, 830, 120, { a: u * .45, pose: 'stand', dir: -1, light: 1, back: .3 }); }),
        TX(['3.78', .45], 'VERY FEW OUTSIDE SCIENTISTS HAVE ACCESS', 170, { x: 960, size: 24, col: AMBER.lit, d: .7 })],
      out: SLIDE(-1) }),
    doorShot('3.79', { c0: [1250, 540, 1.15], labels: 1, out: SLIDE(-1) }),
    // 3.80 – 3.81 notice where each of those four lab tests was run: inside the company that made the claims
    shot({ id: '3.80', type: 'E', bg: night([960, 460, 1000, .42]),
      els: [FN('3.80', (ctx, t, u, s) => { const m = on(t, s, '3.81', 1.6); for (let i = 0; i < 4; i++) { const x = lerp(420 + i * 120, 1300 + (i - 1.5) * 50, m), y = lerp(470, 520, m); K.halo(ctx, x, y, 40, .5, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.fillRect(x - 24, y - 22, 48, 44); } }),
        TX('3.80', 'FOUR LAB TESTS', 640, { x: 600, size: 24, to: '3.81' }), IC('3.81', 'building', 1300, 470, 300, { col: CYAN.body }), TX('3.81', 'INSIDE THE COMPANY THAT MADE THE CLAIMS', 720, { x: 1250, size: 24 })],
      out: SLIDE(-1) }),
    // 3.82 MID-ROLL 4: so can any of this be trusted? (HARD cut)
    questionShot('3.82', { els: [IC('3.82', 'magnifier', 960, 260, 130, { col: GOLD.lit })] }),
  ];
}
