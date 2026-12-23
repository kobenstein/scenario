// Film 115 · HOOK (H.01 – H.38) + the first lock's name (1.01 – 1.02). Leitbild → DNA → the glass cabinet → the curve (chart) → the title
// over the city → the archive → the list online → your living room → the product manager in Spain (stars, the signal, set aside) → the door.
import * as K from '../lib/f115_kit.mjs';
import { doorShot, LOCKCAM } from './common.mjs';
const { P, GOLD, AMBER, CYAN, INK, clamp, lerp, sineIO, on, live, shot, TX, SB, BG, NM, IC, STP, FIG, LN, STK, BOX, DISC, SAY, FN, night, PULL, PORT, IRIS, SLIDE, DOT } = K;
const MARK = [20, 33, 45], MX = (i) => -60 + i * 36;

export default function () {
  return [
    // H.01 THE LEITBILD (thumbnail A): the gold curve over the night city, Model 7 at the top, you on the roof
    shot({ id: 'H.01', type: 'W', push: .045,
      bg: (ctx, t, s) => K.city(ctx, t, { u: lerp(.8, 1, sineIO(clamp(t / 2.6))), top: on(t, s, 'two hundred', 1.2) }),
      els: [NM('two hundred', 200, 360, { pre: '~', x: 560, size: 190 }), TX('secrets', 'POSSIBLE FINDS · IN WEEKS', 440, { x: 560, size: 28 })],
      out: IRIS(DOT[5][0], DOT[5][1], 26) }),
    // H.02 – H.03 hidden in DNA; gold rings: things no scientist had spotted
    shot({ id: 'H.02', type: 'M', push: .04,
      bg: (ctx, t, s) => K.dna(ctx, t, { marks: MARK, mk: on(t, s, 'H.03', 1.2), letters: .7, scan: on(t, s, 'H.02') }),
      els: [TX('H.02', 'DNA', 200, { size: 40 }), SB('spotted', 'NO SCIENTIST HAD SPOTTED THEM', 790, { size: 24, col: P.cream })],
      out: IRIS(MX(33), 470, 44) }),
    // H.04 – H.06 the glass cabinet: Model 7, you cannot use it, kept in-house
    shot({ id: 'H.04', type: 'M', cam: [['H.05', 900, 520, 1.06, 2.5]],
      bg: (ctx, t, s) => { K.ground(ctx, t, { glow: [960, 470, 900, .4] }); K.glassCase(ctx, t, { lock: on(t, s, 'use it'), you: on(t, s, 'H.05', 1.2) }); },
      els: [BG('H.04', 'Model 7', 160, { size: 92 }), SB('use it', 'NOT RELEASED', 300, { x: 1440, size: 22, col: P.cream }), K.STP('H.06', 'IN-HOUSE ONLY', 1440, 370, { size: 36 })],
      out: IRIS(960, 470, 74) }),
    // H.07 – H.13 the number is not the scary part: the curve is (the paper's chart: six models, ~50×, Model 7 at the top)
    shot({ id: 'H.07', type: 'E', push: .03,
      bg: (ctx, t, s) => K.chart(ctx, t, { axes: on(t, s, 'H.08'), names: on(t, s, ['H.08', .4], 2), bars: 5 * on(t, s, ['H.08', .5], 3.5) + on(t, s, 'H.10', 1.2), curve: on(t, s, 'H.11', 2.4), x50: on(t, s, 'H.12', 1.4), top: on(t, s, 'H.13') }),
      els: [NM('H.07', 200, 500, { pre: '~', size: 230, to: 'H.08' }), SB('scary', 'NOT THE SCARY PART', 590, { size: 24, to: 'H.08' })],
      out: SLIDE(-1) }),
    // H.14 the title over the city (leitbild, second appearance)
    shot({ id: 'H.14', type: 'W', push: .04,
      bg: (ctx, t, s) => K.city(ctx, t, { u: 1, top: .6, youH: 120, pose: 'lift' }),
      els: [BG('H.14', 'Anyone can be a scientist now.', 330, { x: 640, size: 84, warm: .3 })],
      out: PORT([1280, 680, 280, 158]) }),
    // H.15 – H.17 machines read the DNA of life: the archive; tens of thousands of possible discoveries; one lab cannot test them all
    shot({ id: 'H.15', type: 'M', cam: [['H.17', 960, 440, 1.4, 3]],
      bg: (ctx, t, s) => K.archive(ctx, t, { agents: on(t, s, 'H.15', 2), glow: on(t, s, 'H.16', 1.5) * .9, pour: on(t, s, 'tens of thousands', 2.5) * .8, bench: on(t, s, 'H.17'), plate: 'PUBLIC DNA ARCHIVES', plateU: on(t, s, 'DNA of life') }),
      els: [NM('tens of thousands', 10000, 330, { size: 120, suf: 's', pre: '', step: 1000, to: 'H.17' }), SB('possible discoveries', 'POSSIBLE DISCOVERIES', 400, { size: 24, col: P.cream, to: 'H.17' }), TX('single lab', 'ONE LAB', 330, { size: 26 })],
      out: PORT([900, 380, 120, 70]) }),
    // H.18 – H.21 a first list went online: open to everyone, including you; a laptop and a question
    shot({ id: 'H.18', type: 'E',
      bg: night([960, 470, 1000, .45]),
      els: [BOX('H.18', [500, 210, 920, 560], { fa: .85 }), FN('H.18', (ctx, t, u) => { ctx.save(); ctx.globalAlpha *= u; K.screenList(ctx, 500, 210, 920, 560, t, { scroll: .4 }); ctx.restore(); }),
        K.STP('H.19', 'OPEN TO EVERYONE', 960, 480, { size: 44 }), FIG('H.20', 'you', 1620, 830, 300, { dir: -1, pose: 'point', look: .2 }),
        IC('H.21', 'laptop', 300, 470, 170, { col: CYAN.body }), IC('a question', 'question', 300, 680, 150)],
      out: PULL(K.SCREEN) }),
    // H.22 can you really make a discovery from your living room?
    shot({ id: 'H.22', type: 'S',
      bg: (ctx, t, s) => K.room(ctx, t, { screen: (c, x, y, w, h, tt) => K.screenList(c, x, y, w, h, tt, { scroll: .3 }) }),
      els: [IC('living room', 'question', 960, 175, 130, { bob: 1 })],
      out: SLIDE(-1) }),
    // H.23 – H.24 a product manager in Spain; astronomy is his hobby
    shot({ id: 'H.23', type: 'S', cam: [['H.24', 1200, 420, 1.12, 2.5]],
      bg: (ctx, t, s) => K.room(ctx, t, { who: 'person', youX: 600, screen: (c, x, y, w, h, tt) => { K.sky(c, tt, { scan: on(tt, s, 'H.24') }); } }),
      els: [TX('Spain', 'SPAIN · PRODUCT MANAGER', 220, { size: 28 }), IC('H.24', 'telescope', 1560, 470, 170, { col: P.cream })],
      out: PORT(K.SCREEN) }),
    // H.25 – H.29 free NASA data, star by star; a single signal; a possible planet a little larger than Earth; set aside; he did not
    shot({ id: 'H.25', type: 'M', push: .03,
      bg: (ctx, t, s) => K.sky(ctx, t, { scan: live(t, s, 'H.25', 'H.26'), box: [220, 270, 1700, 800], cand: on(t, s, 'H.26') * (1 - on(t, s, 'H.27')) }),
      els: [TX('NASA data', 'FREE NASA DATA · STAR BY STAR', 200, { size: 28 }),
        FN('H.26', (ctx, t, u, s) => { ctx.save(); ctx.globalAlpha *= 1 - on(t, s, 'H.27', .6); K.lightCurve(ctx, t, { x: 420, y: 520, w: 1080, h: 230, u: clamp(u * 1.6), dip: on(t, s, 'stood out') }); ctx.restore(); }),
        FN('H.27', (ctx, t, u, s) => K.planets(ctx, t, u * (1 - on(t, s, 'H.30', .5)))), TX('larger than Earth', 'A LITTLE LARGER THAN EARTH', 260, { size: 26 }),
        K.STP('set it aside', 'SET ASIDE', 1180, 330, { size: 46, to: 'H.29' }), SB('software', 'THE PROFESSIONALS’ SOFTWARE', 790, { size: 22, to: 'H.29' }),
        FN('H.29', (ctx, t, u) => { K.hand(ctx, 1180, 640 - 60 * sineIO(u), 1.6, -1.6, u); K.halo(ctx, 1180, 470, 260, .45 * u, GOLD.base, GOLD.core); })],
      out: SLIDE(-1) }),
    // H.30 – H.31 maybe the next discovery doesn't need a lab coat; maybe it needs a question
    shot({ id: 'H.30', type: 'E', push: .04,
      bg: night([960, 450, 900, .45]),
      els: [IC('H.30', 'coat', 760, 450, 300, { col: P.cream, to: 'H.31' }), STK('lab coat', [600, 470, 320], { to: 'H.31' }), IC('H.31', 'question', 960, 470, 320, { col: AMBER.lit, bob: 1 })],
      out: IRIS(960, 450, 90) }),
    // H.32 – 1.02 the door with four locks: a title · time · tools · a laboratory; all four are being picked; the last is the hardest
    doorShot('H.32', { cam: [['H.38', ...LOCKCAM(3, 1.7)], ['1.01', ...LOCKCAM(0, 1.7), 2.4]],
      show: (t, s) => [on(t, s, 'H.33'), on(t, s, 'H.34'), on(t, s, 'H.35'), on(t, s, 'H.36')], labels: (t, s) => [on(t, s, 'H.33'), on(t, s, 'H.34'), on(t, s, 'H.35'), on(t, s, 'H.36')],
      pick: (t, s) => { const k = live(t, s, 'H.37', '1.01'); return [k, k, k, Math.max(k, live(t, s, 'H.38', '1.01'))]; },
      hi: (t, s) => (t >= s.r('1.01') ? 0 : t >= s.r('H.38') ? 3 : -1), you: (t, s) => 1 - on(t, s, 'H.38'), youX: 430,
      out: SLIDE(-1) }),
  ];
}
