// The three machines and the voting booths they sit in.
import { form, halo, orb, orbIn, osc, P, rgba, s2, scaled, sh, type } from './kit.mjs';
import { placed, stamp, TONE } from './base.mjs';

export const MACHINES = ['claude', 'astra', 'gemini'];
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
 * A machine: a disc of cyan light, never a robot. x, y = its middle, r = radius in px (of the whole sign).
 * who: 'any' = just the disc | 'claude' = a disc with one ring | 'astra' = a disc with a slit of four points | 'gemini' = two discs that touch
 * on 0..1 = its light, below 1 it is asleep (dull blue) · glow = strength of the light around it · t = seconds, then it breathes · squash 0..1 = seen from the side (1 = only a line), rot = turned · den = fixed density for zooms
 */
export function machine(ctx, x, y, r, { who = 'any', on = 1, glow = 1, t = 0, squash = 0, rot = 0, den = undefined } = {}) {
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
const frameArt = (day) => (c) => {
  const wood = day ? ['#c59a6a', '#ffe9c0', '#7a5560'] : ['#27337c', '#6d86dc', '#0d1344'];
  // posts, header, front panel, feet
  form(c, (q) => { q.rect(8, 40, 404, 730); q.rect(WX + WW, WY, -WW, WH); }, wood[0], sh(-10, 0, 110, 60, wood[1], 0.65), sh(440, 820, 230, 520, wood[2], 0.85));
  form(c, [[0, 20], [420, 20], [420, 94], [0, 94]], wood[0], sh(0, 8, 0, 60, wood[1], 0.8), sh(0, 104, 0, 72, wood[2], 0.9));
  form(c, [[8, 656], [412, 656], [412, 668], [8, 668]], wood[2]);
  form(c, (q) => q.roundRect(...BOOTH.slot, 8), '#050822');
  form(c, (q) => q.roundRect(BOOTH.slot[0] - 10, 698, BOOTH.slot[2] + 20, 8, 4), wood[1]);
  for (const x of [26, 356]) form(c, [[x, 768], [x + 38, 768], [x + 34, 800], [x + 4, 800]], wood[2], sh(x, 760, x, 800, wood[0], 0.6));
};
const FOLDS = 9;
/** One fold of the curtain, stretched to the width it has when the curtain is drawn */
const foldArt = (day) => (c) => {
  const [base, lit, dark] = day ? ['#8fa6e2', '#eef3ff', '#53609f'] : TONE.curtain;
  form(c, [[0, 0], [60, 0], [60, WH + 40], [0, WH + 40]], base, sh(-6, 0, 30, 0, lit, 0.8), sh(66, 0, 26, 0, dark, 0.95), sh(0, -20, 0, 90, dark, 0.7));
};
/**
 * A voting booth with a curtain and a machine in it. x, y = the middle of its feet, h = height in px (it is .525 h wide).
 * who = which machine · open 0..1 = curtain drawn to the side · on 0..1 = light of the machine · seep 0..1 = cyan light under the curtain when it is closed · name 0..1 = the name on the header
 * day 0 | 1 = night hall or morning light · t = seconds, the cloth moves · slip(c) = what comes out of the slot, origin at the middle of the slot, in units (the booth is 800 high)
 * den = fixed density for zooms. boothPoint() gives the place of slot, window and header on the screen
 */
export function booth(ctx, x, y, h, { who = 'claude', open = 0, on = 1, seep = 1, name = 0, day = 0, t = 0, slip = null, den = undefined } = {}) {
  scaled(ctx, x, y, h / BOOTH.h, (c) => {
    c.translate(-BOOTH.w / 2, -BOOTH.h);
    // inside
    c.save();
    c.beginPath();
    c.rect(WX, WY, WW, WH);
    c.clip();
    form(c, [[WX, WY], [WX + WW, WY], [WX + WW, WY + WH], [WX, WY + WH]], '#07123c', orb(210, 340, 360, '#0f5a86', 0.95 * Math.round(on * 16) / 16));
    if (open > 0.01) machine(c, 210, 350, 150, { who, on, t, den });
    else halo(c, 210, 350, 300, P.c2, 0.7 * on);
    // curtain: the folds move together to the left
    const width = WW * (1 - 0.74 * s2(open));
    for (let i = 0; i < FOLDS; i++) {
      const wide = width / FOLDS;
      const sway = 3.5 * Math.sin(t * 0.9 + i * 0.8);
      c.save();
      c.transform(wide / 60, 0, sway / WH, 1, WX + i * wide, WY);
      stamp(c, `booth fold ${day}`, 60, WH + 40, foldArt(day), 0, -14 + 3 * Math.sin(i * 2.1), 1, 1);
      c.restore();
    }
    c.restore();
    stamp(c, `booth frame ${day}`, BOOTH.w, BOOTH.h, frameArt(day), 0, 0, 1, den);
    if (seep > 0 && on > 0) {
      halo(c, 210, WY + WH - 6, 240, P.c1, 0.75 * seep * on * (1 + osc(t, 0.18, x)), { flat: 0.3 });
      form(c, [[WX, WY + WH - 7], [WX + WW, WY + WH - 7], [WX + WW, WY + WH], [WX, WY + WH]], rgba(P.c0, 0.85 * seep * on));
    }
    if (name > 0) {
      c.save();
      c.beginPath();
      c.rect(0, 22, 420, 72);
      c.clip();
      type(c, BOOTH.name[who], 210, 78 + 70 * (1 - name), { size: 60, align: 'center', color: day ? '#2a2146' : P.c0 });
      c.restore();
    }
    if (slip) placed(c, 210, 686, 1, 0, slip);
  });
}
/** From units of a booth (420 × 800) to the screen: boothPoint({ x, y, h }, ...BOOTH.slot) */
export const boothPoint = ({ x, y, h }, ux, uy) => [x + ((ux - BOOTH.w / 2) * h) / BOOTH.h, y + ((uy - BOOTH.h) * h) / BOOTH.h];
