// Film 115 · 6 · WHAT YOU CAN DO TONIGHT + CLOSE (6.01 – END). Volunteers (comets, Zooniverse) → tonight from your living room: open the
// catalog, search the protein library, the feedback form; or a field with public data (Minor Planet Center, open math problems) → a question
// of your own → the rules (candidate · agreeing machines are no proof · publish to rerun · search the known, ask outside) → yourself → can
// anyone be a scientist? to ask, to search, to doubt: yes → three locks open, the fourth half turned → whoever pays holds the key → guesses by
// the thousand, the questions come from us (Sudre) → the leitbild: Model 7 is not the last model, the next needs a question → channel ·
// course → the door stands open, your turn → END: the open door, calm, no text (room for the end screen).
import * as K from '../lib/f115_kit.mjs';
import { doorShot, listShot, quoteShot } from './common.mjs';
const { P, GOLD, AMBER, CYAN, INK, clamp, lerp, sineIO, on, live, shot, TX, SB, BG, IC, STP, FIG, LN, STK, DISC, SAY, FN, night, PULL, PORT, IRIS, SLIDE, mrPre, SCREEN } = K;
const pill = (a, x, y, txt) => FN(a, (ctx, t, u) => { ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(x - 120, y - 28, 240, 56, 28); ctx.fill(); K.T(ctx, txt, x, y + 9, { size: 22, weight: 600, col: P.night0, align: 'center', spacing: .16 }); ctx.restore(); });

// a list on the laptop screen (design space of the screen rect): title + rows [anchor, icon, text, sub, col], each on its sentence
function screenList(c, t, s, x, y, w, k, title, items, dy = 76) {
  if (k <= 0) return; c.save(); c.globalAlpha *= k;
  K.caps(c, title, x + w / 2, y + 40, 1, { size: 14, col: GOLD.lit, align: 'center', spacing: .16 });
  items.forEach(([a, icon, txt, sub, col], i) => { const u = on(t, s, a, .7); if (u <= 0) return; const yy = y + 104 + i * dy;
    c.save(); c.globalAlpha *= u; c.translate(x + 52, yy - 6); c.scale(.36, .36); K.ICON[icon](c, t, { col: col || GOLD.lit, lw: 7 }); c.restore();
    K.caps(c, txt, x + 92, yy, u, { size: 17, col: col || P.cream, spacing: .12 }); if (sub) K.caps(c, sub, x + 92, yy + 22, u, { size: 11, col: INK.sub, spacing: .14 }); });
  c.restore();
}

export default function () {
  return [
    // 6.01 – 6.04 more than you might think: a long line of volunteers; most known comets; Zooniverse: more than three million people
    shot({ id: '6.01', type: 'S', pre: mrPre('6.01', 6), push: .04, bg: (ctx, t, s) => K.crowd(ctx, t, { n: .25 + .75 * on(t, s, '6.02', 3), comets: on(t, s, '6.03', 1.5) }),
      els: [TX('6.01', 'MORE THAN YOU MIGHT THINK', 200, { size: 28, to: '6.02' }), TX(['6.02', .4], 'A LONG LINE', 200, { size: 28, to: '6.03' }),
        TX(['6.03', .4], 'MOST KNOWN COMETS · FOUND BY VOLUNTEERS', 200, { size: 28, to: '6.04' }),
        BG(['6.04', .4], 'More than 3 million people', 330, { size: 78 }), SB('Zooniverse', 'ONE PLATFORM · ZOONIVERSE · SCIENCE IN THEIR SPARE TIME', 410, { size: 21, col: P.cream })],
      out: PULL(SCREEN) }),
    // 6.05 – 6.14 tonight, from your living room: the laptop is the lab for the first three locks (three open padlocks on the screen) →
    // the camera moves into the screen: open the catalog · search the protein library · the feedback form → or a field with public data and
    // a place to report: the Minor Planet Center · open math problems (hundreds still open)
    shot({ id: '6.05', type: 'M', push: .02, cam: [['6.07', 960, 470, 1.62, 2.2]], bg: (ctx, t, s) => K.room(ctx, t, { you: 1,
      screen: (c, x, y, w, h, tt) => {
        const k = on(tt, s, '6.06', 1) * (1 - on(tt, s, '6.07', .6));
        if (k > 0) for (let i = 0; i < 3; i++) K.padlock(c, x + w * (i + 1) / 4, y + h / 2 + 24, 96, tt, { a: k, open: clamp(k * 1.4 - i * .2), icon: K.LOCKS[i][1], glow: k });
        screenList(c, tt, s, x, y, w, on(tt, s, '6.07') * (1 - on(tt, s, '6.11', .6)), 'TONIGHT', [['6.07', 'page', 'OPEN THE CATALOG', 'ANY ENTRY · WITH OR WITHOUT A GRANT'], ['6.09', 'magnifier', 'SEARCH THE PROTEIN LIBRARY', 'A FREE ACCOUNT'], ['6.10', 'form', 'THE FEEDBACK FORM', 'IF SOMETHING CATCHES YOUR EYE']]);
        screenList(c, tt, s, x, y, w, on(tt, s, '6.11'), 'OR A FIELD WITH PUBLIC DATA', [['6.12', 'telescope', 'THE MINOR PLANET CENTER', 'REPORTS OF NEW OBJECTS IN THE SKY'], ['6.13', 'page', 'OPEN MATH PROBLEMS', 'A PROOF THAT A PROGRAM HAS CHECKED'], ['6.14', 'question', 'HUNDREDS STILL OPEN THIS SUMMER', '', GOLD.core]]);
      } }),
      els: [TX('6.05', 'TONIGHT · FROM YOUR LIVING ROOM', 200, { size: 28, to: '6.06' }), TX(['6.06', .4], 'YOUR LAPTOP IS THE LAB', 200, { size: 28, to: '6.07' }), SB(['6.06', .4], 'FOR THE FIRST THREE LOCKS', 245, { size: 20, col: P.cream, to: '6.07' })],
      out: SLIDE(-1) }),
    // 6.15 – 6.22 the one thing no catalog can hand you: a question of your own → when you think you have found something, work like the
    // product manager in Spain (the rules on your laptop): call it a candidate · agreeing machines are not proof · publish so anyone can rerun
    // it · the lesson of the Maya site (search what is known, ask someone from outside)
    shot({ id: '6.15', type: 'M', push: .03, cam: [['6.17', 960, 470, 1.62, 2.4]], bg: (ctx, t, s) => K.room(ctx, t, { you: 1, glow: .7, screen: (c, x, y, w, h, tt) => {
        const k = 1 - on(tt, s, '6.17', .8); if (k > 0) { c.save(); c.globalAlpha *= k; K.screenList(c, x, y, w, h, tt, { k: -1 }); c.restore(); }
        screenList(c, tt, s, x, y, w, on(tt, s, '6.17'), 'WORK LIKE THE PRODUCT MANAGER IN SPAIN', [['6.18', 'star', 'CALL IT A CANDIDATE', ''], ['6.19', 'agent', 'AGREEING MACHINES ARE NOT PROOF', '', CYAN.body],
          ['6.20', 'page', 'PUBLISH SO ANYONE CAN RUN IT AGAIN', ''], ['6.21', 'map', 'THE LESSON OF THE MAYA SITE', 'SEARCH WHAT IS KNOWN · ASK SOMEONE FROM OUTSIDE']], 58);
      } }),
      els: [TX('6.15', 'THE ONE THING NO CATALOG CAN HAND YOU', 200, { x: 780, size: 26, to: '6.16' }), BG(['6.16', .4], 'A question of your own.', 215, { x: 780, size: 66, to: '6.17' }),
        IC('6.16', 'question', 560, 470, 150, { col: AMBER.lit, bob: 1, to: '6.17' })],
      out: SLIDE(-1) }),
    // 6.23 – 6.24 each rule protects you from the same person: yourself
    shot({ id: '6.23', type: 'S', push: .05, bg: night([960, 600, 900, .5]),
      els: [TX('6.23', 'EACH RULE PROTECTS YOU FROM THE SAME PERSON', 200, { size: 26 }), FIG('6.23', 'you', 960, 900, 380, { pose: 'look' }), BG('6.24', 'Yourself.', 340, { size: 96, warm: .7 })],
      out: SLIDE(-1) }),
    // 6.25 – 6.26 so can anyone be a scientist now? to ask, to search, to doubt your own result: yes
    shot({ id: '6.25', type: 'E', bg: night([960, 470, 1000, .45]),
      els: [BG('6.25', 'Can anyone be a scientist now?', 300, { size: 72 }),
        IC('6.26', 'question', 520, 500, 110, { col: AMBER.lit }), TX('6.26', 'TO ASK', 640, { x: 520, size: 28, col: AMBER.lit }),
        IC('to search', 'magnifier', 960, 500, 110, { col: AMBER.lit }), TX('to search', 'TO SEARCH', 640, { x: 960, size: 28, col: AMBER.lit }),
        IC('to doubt', 'check', 1400, 500, 110, { col: AMBER.lit }), TX('to doubt', 'TO DOUBT YOUR OWN RESULT', 640, { x: 1400, size: 28, col: AMBER.lit }),
        STP('yes', 'YES', 960, 780, { size: 64 })],
      out: SLIDE(-1) }),
    // 6.27 – 6.28 three locks are open; the fourth is half turned
    doorShot('6.27', { c0: [960, 540, 1.0], cam: [['6.28', K.LOCKX + 60, 620, 1.5, 2.2]], hi: (t, s) => (on(t, s, '6.28') > 0 ? 3 : -1), out: SLIDE(-1) }),
    // 6.29 a guess becomes a discovery only when someone tests it
    shot({ id: '6.29', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [IC('6.29', 'question', 520, 430, 170, { col: CYAN.body }), TX('6.29', 'A GUESS', 620, { x: 520, size: 28, col: CYAN.body }),
        LN('someone', [680, 430, 1240, 430], { col: GOLD.lit, lw: 5 }), IC('someone', 'tube', 960, 340, 100, { col: GOLD.lit }), SB('someone', 'SOMEONE TESTS IT', 520, { size: 20, col: P.cream }),
        IC('discovery', 'check', 1400, 430, 170, { col: GOLD.core }), TX('discovery', 'A DISCOVERY', 620, { x: 1400, size: 28, col: GOLD.core })],
      out: SLIDE(-1) }),
    // 6.30 – 6.34 whoever pays for the test holds the key — for this catalog, still mostly one company; whether it gets shared is decided now:
    // by who else pays, and by whether the results stay public
    shot({ id: '6.30', type: 'E', bg: night([960, 440, 1000, .42]),
      els: [IC('6.30', 'key', 960, 300, 180, { col: GOLD.core }), TX('6.30', 'WHOEVER PAYS FOR THE TEST HOLDS THE KEY', 460, { size: 28, to: '6.32' }),
        IC('6.31', 'building', 1460, 300, 110, { col: CYAN.body, to: '6.32' }), SB('6.31', 'FOR THIS CATALOG: STILL MOSTLY ONE COMPANY', 520, { size: 21, col: CYAN.body, to: '6.32' }),
        TX(['6.32', .4], 'WHETHER IT GETS SHARED · DECIDED NOW', 460, { size: 28, col: AMBER.lit }),
        LN('6.33', [900, 520, 600, 640], { col: K.rgba(GOLD.lit, .8), lw: 4, head: false }), IC('6.33', 'purse', 560, 700, 120, { col: GOLD.lit }), TX('6.33', 'WHO ELSE PAYS', 810, { x: 560, size: 26, col: GOLD.lit }),
        LN('6.34', [1020, 520, 1320, 640], { col: K.rgba(GOLD.lit, .8), lw: 4, head: false }), IC('6.34', 'page', 1360, 700, 120, { col: GOLD.lit }), TX('6.34', 'RESULTS STAY PUBLIC', 810, { x: 1360, size: 26, col: GOLD.lit })],
      out: SLIDE(-1) }),
    // 6.35 the machines can deliver guesses by the thousand
    shot({ id: '6.35', type: 'E', bg: night([960, 470, 1000, .42]),
      els: [{ k: 'grid', at: '6.35', x: 300, y: 300, c: 14, g: 6, cols: 66, n: 1320, shape: 'dot', colFn: (i, t) => [CYAN.body, .35 + .3 * Math.sin(t * 2 + i * .7), 0] },
        DISC('6.35', 960, 470, 60), TX('6.35', 'GUESSES BY THE THOUSAND', 800, { size: 30, col: CYAN.body })],
      out: SLIDE(-1) }),
    // 6.36 – 6.38 Gustavo Sudre (King's College London): "The questions worth asking … come from us, from what we care about, what worries us."
    quoteShot('6.36', 'Gustavo Sudre', 'KING’S COLLEGE LONDON', 'CNN · 8 OCT 2026', { from: '6.37', end: '6.39', size: 48, warm: ['us,', 'us', 'us."', 'us.”'], out: IRIS(1590, 760, 80),
      els: [SB('6.36', 'WHAT THE MACHINES CANNOT DELIVER', 300, { x: 700, al: 'left', size: 20, col: P.cream })] }),
    // 6.39 – 6.46 the leitbild: Model 7 is not the last model; each found more than the one before; the next is coming; the next discovery
    // won't need a lab coat, it will need a question → the channel (subscribe)
    shot({ id: '6.39', type: 'W', push: .04, bg: (ctx, t, s) => K.city(ctx, t, { u: 1, dots: 6, top: .4 + .6 * on(t, s, '6.39', 1.5), names: 0, next: on(t, s, '6.41', 2.5) }),
      els: [BG('6.39', 'Not the last model.', 300, { x: 640, size: 72, to: '6.42' }), SB('6.40', 'EACH NEW ONE FOUND MORE THAN THE ONE BEFORE', 370, { x: 640, size: 20, col: P.cream, to: '6.42' }),
        SB('6.41', 'THE NEXT IS ALREADY COMING', 410, { x: 640, size: 20, col: GOLD.lit, to: '6.42' }),
        IC('6.42', 'coat', 470, 330, 170, { col: AMBER.lit, to: '6.43' }), STK(['6.42', 1], [380, 340, 180], { to: '6.43' }),
        IC(['6.43', .4], 'question', 470, 330, 170, { col: AMBER.lit, bob: 1, to: '6.44' }), TX(['6.43', .4], 'A QUESTION', 470, { x: 470, size: 28, col: AMBER.lit, to: '6.44' }),
        TX(['6.44', .4], 'THE GOOD TAKEOFF', 300, { x: 640, size: 30 }), SB('goes well', 'SO THAT SUPERINTELLIGENCE GOES WELL FOR EVERYBODY', 350, { x: 640, size: 20, col: P.cream }), pill('6.46', 640, 440, 'SUBSCRIBE')],
      out: SLIDE(-1) }),
    // 6.47 – 6.49 how films like this are made · the waitlist in the pinned comment (calm)
    shot({ id: '6.47', type: 'S', bg: (ctx, t) => K.room(ctx, t, { screen: (c, x, y, w, h) => { c.fillStyle = K.rgba(GOLD.lit, .12); c.fillRect(x, y, w, h); K.T(c, 'WAITLIST', x + w / 2, y + h / 2 + 12, { size: 34, weight: 600, col: GOLD.lit, align: 'center', spacing: .2 }); } }),
      els: [TX('6.49', 'PINNED COMMENT', 230, { size: 26 })],
      out: SLIDE(-1) }),
    // 6.50 – END the door has never stood this far open; it's your turn: you walk into the light. END (15 s): the open door, calm, no text
    doorShot('6.50', { c0: [960, 540, 1.0], push: .025, labels: (t, s) => 1 - on(t, s, '6.50', 1.5), open: (t, s) => .25 + .75 * sineIO(clamp((t - s.r('6.50')) / 4)),
      you: (t, s) => 1 - on(t, s, 'END', 2.5), walk: (t, s) => sineIO(clamp((t - s.r('6.51')) / 4)), youX: 420 }),
  ];
}
