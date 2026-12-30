// The voting booths of the three AIs, and the disc of cyan light that stands for any machine without a name.
import { form, halo, mix, orb, orbIn, osc, P, rgba, s2, scaled, sh, type } from './kit.mjs';
import { aiFigure } from './ais.mjs';
import { placed, stamp, TONE } from './base.mjs';

/** The three as they are called in this film: Astra is the model, ChatGPT the one everybody knows. All functions here take both names. */
export const MACHINES = ['claude', 'astra', 'gemini'];
/** From a name in this film to the `who` of aiFigure, aiLogo */
export const figureOf = (who) => (who === 'astra' ? 'chatgpt' : who);
const calledHere = (who) => (who === 'chatgpt' ? 'astra' : who);
/** The discs of each machine in units of its radius: [x, y, r] */
const DISCS = { any: [[0, 0, 1]], claude: [[0, 0, 0.74]], astra: [[0, 0, 1]], gemini: [[-0.5, 0, 0.5], [0.5, 0, 0.5]] };
const REST = '#1d4f78';

function disc(c, x, y, r) {
  form(c, (q) => q.arc(x, y, r, 0, 7), P.c2, orb(x - r * 0.12, y - r * 0.18, r * 0.98, P.c0, 1, 1.1), orbIn(x, y, r * 1.02, P.c4, 0.95));
  c.strokeStyle = rgba(P.c0, 0.55);
  c.lineWidth = Math.max(2, r * 0.018);
  c.beginPath();
  c.arc(x, y, r * 0.9, 0, 7);
  c.stroke();
}
const machineArt = (who) => (c) => {
  const R = 300;
  c.translate(400, 400);
  if (who === 'claude') { // one ring round the disc
    form(c, (q) => { q.arc(0, 0, R, 0, 2 * Math.PI); q.closePath(); q.moveTo(R * 0.87, 0); q.arc(0, 0, R * 0.87, 0, 2 * Math.PI, true); q.closePath(); }, P.c1, sh(-R, -R, R * 0.3, R * 0.3, P.c0, 0.9), sh(R, R, 0, 0, P.c3, 0.85));
  }
  for (const [x, y, r] of DISCS[who]) disc(c, x * R, y * R, r * R);
  if (who === 'astra') { // a slit with four points
    const star = (size) => (q) => {
      q.moveTo(0, -size);
      for (const [cx, cy, x, y] of [[0.09, -0.09, 1, 0], [0.09, 0.09, 0, 1], [-0.09, 0.09, -1, 0], [-0.09, -0.09, 0, -1]]) q.quadraticCurveTo(cx * size, cy * size, x * size, y * size);
    };
    form(c, star(R * 0.76), P.c5, orb(0, 0, R * 0.3, '#010a1c', 0.8));
    c.strokeStyle = rgba(P.c0, 0.8);
    c.lineWidth = 5;
    c.beginPath();
    star(R * 0.76)(c);
    c.stroke();
  }
};
const machineOff = (who) => (c) => {
  machineArt(who)(c);
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = rgba(REST, 0.82);
  c.fillRect(-400, -400, 800, 800);
};
/**
 * A machine without a name: a disc of cyan light, never a robot. Claude, Astra and Gemini are figures (aiFigure in ais.mjs), their discs are only kept for older pictures. x, y = its middle, r = radius in px (of the whole sign).
 * who: 'any' = just the disc | 'claude' = a disc with one ring | 'astra' = a disc with a slit of four points | 'gemini' = two discs that touch
 * on 0..1 = its light, below 1 it is asleep (dull blue) · glow = strength of the light around it · t = seconds, then it breathes · squash 0..1 = seen from the side (1 = only a line), rot = turned · den = fixed density for zooms
 */
export function machine(ctx, x, y, r, { who: called = 'any', on = 1, glow = 1, t = 0, squash = 0, rot = 0, den = undefined } = {}) {
  const who = calledHere(called);
  const size = (r / 300) * (1 + 0.012 * Math.sin(t * 1.4));
  if (glow > 0 && on > 0) halo(ctx, x, y, r * 2.5, P.c2, 0.6 * glow * on * (1 + osc(t, 0.12, r)));
  placed(ctx, x, y, 1, rot, (c) => {
    c.scale(1 - 0.94 * squash, 1);
    if (on < 1) stamp(c, `machine off ${who}`, 800, 800, machineOff(who), -400 * size, -400 * size, size, den);
    if (on > 0) {
      c.globalAlpha *= on;
      stamp(c, `machine ${who}`, 800, 800, machineArt(who), -400 * size, -400 * size, size, den);
    }
  });
}

// ── the booth ──
export const BOOTH = { w: 420, h: 800, name: { claude: 'CLAUDE', astra: 'ASTRA', gemini: 'GEMINI' }, window: [34, 96, 352, 560], slot: [80, 676, 260, 20] };
const [WX, WY, WW, WH] = BOOTH.window;
const SILL = 768; // the threshold, when the front panel stands open
const woodOf = (day) => (day ? ['#c59a6a', '#ffe9c0', '#7a5560'] : ['#27337c', '#6d86dc', '#0d1344']);
/** The front panel with its rail and the slot, x0 … x1 = how much of its width */
function panel(c, wood, x0, x1) {
  form(c, [[x0, 656], [x1, 656], [x1, 668], [x0, 668]], wood[2]);
  form(c, (q) => q.roundRect(...BOOTH.slot, 8), '#050822');
  form(c, (q) => q.roundRect(BOOTH.slot[0] - 10, 698, BOOTH.slot[2] + 20, 8, 4), wood[1]);
}
const carved = (wood) => [sh(-10, 0, 110, 60, wood[1], 0.65), sh(440, 820, 230, 520, wood[2], 0.85)];
/** gateless = without the front panel, which is then a gate of its own */
const frameArt = (day, gateless = false) => (c) => {
  const wood = woodOf(day);
  // posts, header, front panel, feet
  form(c, (q) => { q.rect(8, 40, 404, 730); q.rect(WX + WW, WY, -WW, gateless ? SILL - WY : WH); }, wood[0], ...carved(wood));
  form(c, [[0, 20], [420, 20], [420, 94], [0, 94]], wood[0], sh(0, 8, 0, 60, wood[1], 0.8), sh(0, 104, 0, 72, wood[2], 0.9));
  if (!gateless) panel(c, wood, 8, 412);
  for (const x of [26, 356]) form(c, [[x, 768], [x + 38, 768], [x + 34, 800], [x + 4, 800]], wood[2], sh(x, 760, x, 800, wood[0], 0.6));
};
const gateArt = (day) => (c) => {
  form(c, [[WX, 656], [WX + WW, 656], [WX + WW, SILL], [WX, SILL]], woodOf(day)[0], ...carved(woodOf(day)));
  panel(c, woodOf(day), WX, WX + WW);
};
/** The front panel on its hinge at the left post, swung towards us: open 0..1 */
function gate(c, day, open, den) {
  const turn = open * 1.42;
  const [wide, near] = [Math.cos(turn), 0.16 * Math.sin(turn)];
  c.save();
  c.transform(wide, near * 0.55, 0, 1, WX * (1 - wide), -WX * near * 0.55); // its free end comes closer, so it hangs a little lower
  stamp(c, `booth gate ${day}`, BOOTH.w, BOOTH.h, gateArt(day), 0, 0, 1, den);
  c.restore();
}
/** Where the one who lives here stands, in units of the booth: [x, y, height]. step 0 = in the booth, 1 = in front of it */
const STANDS = [[256, 742, 560], [210, 866, 640]];
const standing = (open, step) => {
  const [[x0, y0, h0], [x1, y1, h1]] = STANDS;
  const inside = mix(210, x0, s2(open)); // in the middle of what the curtain leaves free
  return [mix(inside, x1, step), mix(y0, y1, step), mix(h0, h1, step)];
};
/** The same on the screen: { x, y, h } for aiFigure and aiHead */
export function boothFigure(place, { open = 1, step = 0 } = {}) {
  const [ux, uy, high] = standing(open, step);
  const [x, y] = boothPoint(place, ux, uy);
  return { x, y, h: (high * place.h) / BOOTH.h };
}
/** The shadow that the one behind the curtain throws on the cloth */
const shadowArt = (who) => (c) => {
  aiFigure(c, 210, 800, 700, { who: figureOf(who), glow: 0 });
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = '#0a1240';
  c.fillRect(0, 0, BOOTH.w, BOOTH.h);
};
const FOLDS = 9;
/** One fold of the curtain, stretched to the width it has when the curtain is drawn */
const foldArt = (day) => (c) => {
  const [base, lit, dark] = day ? ['#8fa6e2', '#eef3ff', '#53609f'] : TONE.curtain;
  form(c, [[0, 0], [60, 0], [60, WH + 40], [0, WH + 40]], base, sh(-6, 0, 30, 0, lit, 0.8), sh(66, 0, 26, 0, dark, 0.95), sh(0, -20, 0, 90, dark, 0.7));
};
/**
 * A voting booth with a curtain, and one of the three AIs in it. x, y = the middle of its feet, h = height in px (it is .525 h wide).
 * who = 'claude' | 'astra' (or 'chatgpt') | 'gemini' | 'any' (a cyan disc, no name) · open 0..1 = curtain drawn to the side · on 0..1 = awake · seep 0..1 = cyan light under the curtain when it is closed · name 0..1 = the name on the header
 * gate 0..1 = the front panel swings open, so somebody can come out · step 0..1 = the figure has stepped out in front of the booth (needs gate: 1) · pose = options of aiFigure for it (arms, raise, turn, nod, talk, flip …) · empty: true = nobody inside, the film draws the figure
 * shadow 0..1 = a lamp behind the closed curtain throws the shadow of the figure on the cloth
 * day 0 | 1 = night hall or morning light · t = seconds, the cloth moves · slip(c) = what comes out of the slot, origin at the middle of the slot, in units (the booth is 800 high)
 * den = fixed density for zooms. boothPoint() gives the place of slot, window and header on the screen, boothFigure() that of the figure
 */
export function booth(ctx, x, y, h, { who: called = 'claude', open = 0, on = 1, seep = 1, name = 0, gate: ajar = 0, step = 0, pose = {}, empty = false, shadow = 0, day = 0, t = 0, slip = null, den = undefined } = {}) {
  const who = calledHere(called);
  scaled(ctx, x, y, h / BOOTH.h, (c) => {
    c.translate(-BOOTH.w / 2, -BOOTH.h);
    const [fx, fy, high] = standing(open, step);
    const outside = fy > SILL; // over the threshold: from here on in front of the booth
    const figure = () => aiFigure(c, fx, fy, high, { who: figureOf(who), t, on, ph: 1.5 * step, amp: Math.sin(Math.PI * step), ...pose });
    const lives = open > 0.01 && !empty;
    // inside
    c.save();
    c.beginPath();
    c.rect(WX, WY, WW, (ajar > 0 ? SILL : WY + WH) - WY);
    c.clip();
    form(c, [[WX, WY], [WX + WW, WY], [WX + WW, SILL], [WX, SILL]], '#07123c', orb(210, 340, 360, '#0f5a86', 0.95 * Math.round(on * 16) / 16));
    if (ajar > 0) form(c, [[WX + 44, 690], [WX + WW - 44, 690], [WX + WW, SILL], [WX, SILL]], '#0d2a5e', sh(0, SILL + 10, 0, 690, '#2a86a8', 0.8));
    if (lives && who === 'any') machine(c, 210, 350, 150, { on, t, den });
    else if (lives && !outside) figure();
    else if (!lives) halo(c, 210, 350, 300, P.c2, 0.7 * on);
    // curtain: the folds move together to the left
    const width = WW * (1 - 0.74 * s2(open));
    for (let i = 0; i < FOLDS; i++) {
      const wide = width / FOLDS;
      const sway = 3.5 * Math.sin(t * 0.9 + i * 0.8);
      c.save();
      c.transform((wide + 1.5) / 60, 0, sway / WH, 1, WX + i * wide, WY); // a little wider, so no slit opens between two folds
      stamp(c, `booth fold ${day}`, 60, WH + 40, foldArt(day), 0, -14 + 3 * Math.sin(i * 2.1), 1, 1);
      c.restore();
    }
    if (shadow > 0) {
      halo(c, 210, 300, 330, P.c1, 0.75 * shadow);
      c.save();
      c.globalAlpha *= 0.85 * shadow;
      stamp(c, `booth shadow ${who}`, BOOTH.w, BOOTH.h, shadowArt(who), 4 * Math.sin(t * 1.7), 0, 1, den);
      c.restore();
    }
    c.restore();
    stamp(c, `booth frame ${day}${ajar > 0 ? ' gateless' : ''}`, BOOTH.w, BOOTH.h, frameArt(day, ajar > 0), 0, 0, 1, den);
    if (seep > 0 && on > 0) {
      halo(c, 210, WY + WH - 6, 240, P.c1, 0.75 * seep * on * (1 + osc(t, 0.18, x)), { flat: 0.3 });
      form(c, [[WX, WY + WH - 7], [WX + WW, WY + WH - 7], [WX + WW, WY + WH], [WX, WY + WH]], rgba(P.c0, 0.85 * seep * on));
    }
    if (name > 0 && BOOTH.name[who]) {
      c.save();
      c.beginPath();
      c.rect(0, 22, 420, 72);
      c.clip();
      type(c, BOOTH.name[who], 210, 78 + 70 * (1 - name), { size: 60, align: 'center', color: day ? '#2a2146' : P.c0 });
      c.restore();
    }
    if (ajar > 0) gate(c, day, ajar, den);
    if (lives && outside && who !== 'any') {
      form(c, (q) => q.ellipse(fx, fy - 4, 0.17 * high, 0.03 * high, 0, 0, 7), rgba('#050822', 0.6 * s2((fy - SILL) / 60)));
      figure();
    }
    if (slip) placed(c, 210, 686, 1, 0, slip);
  });
}
/** From units of a booth (420 × 800) to the screen: boothPoint({ x, y, h }, ...BOOTH.slot) */
export const boothPoint = ({ x, y, h }, ux, uy) => [x + ((ux - BOOTH.w / 2) * h) / BOOTH.h, y + ((uy - BOOTH.h) * h) / BOOTH.h];
