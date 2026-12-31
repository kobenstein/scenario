// The end of the film, second half, 24:55 to 26:51: a hall full of people who want to be there, the morning at the door that stays shut, the kitchen at twenty past ten, and the question.
import { form, H, lin, rgba, W } from '../../../../bausatz/index.mjs';
import { deskShot, hallShot } from '../lib/sb_hall.mjs';
import { frontWindow, gateShot, openGate, ticket, ticketBox, ticketShot } from '../lib/sb_gate.mjs';
import { badgeAtDoor, badgeAtReader, badgeBox, cardTurns, carriedBox, doorShot, insideShot, lampBox, onlyBadge, readerShot } from '../lib/sb_door.mjs';
import { doorOpens, driveShot, headlights, keyShot, lightBox, lightToLock, lockBox, seatBox } from '../lib/sb_drive.mjs';
import { goldWords, homeShot } from '../lib/sb_home.mjs';
import { calcShot, holeOfO, wordsToKeys } from '../lib/sb_calc.mjs';
import { brochureBox, brochureToDoor, doorBox, gapBox, reallyShot, selfShot } from '../lib/sb_self.mjs';
import { yearsShot } from '../lib/sb_trees.mjs';
import { questionShot, youShot } from '../lib/sb_you.mjs';
import { boardTurns, endNote, endShot, landShot, plankBox } from '../lib/sb_land.mjs';
import { boardBox, makingShot, noteOnItsWay } from '../lib/sb_end.mjs';
import { boxOnItsWay, staysOn } from '../lib/sb_parts.mjs';
import { outOf, through } from '../lib/s2_ways.mjs';
import { becomes } from '../lib/s5b_parts.mjs';
import { unfolds } from '../lib/s7_parts.mjs';
import { along } from '../lib/s3b_parts.mjs';
import { pan } from '../lib/signs.mjs';

/** The card stays in the picture while everything round it moves on */
const cardStays = (next) => staysOn({ dir: [1, 0], lead: 0.5, dur: 1.35, flags: [[ticketShot, 'gone'], [doorShot, 'gone']], carry: (ctx, u, share, t, s) => cardTurns(ticket, ticketBox, badgeBox)(ctx, u, share, t, s, next.s) });

/** The golden half leaves the poster and becomes the keys */
const goldStays = (next) => {
  const way = along({ dir: [0, 1], lead: 0.45, dur: 0.95, carry: (ctx, u, share, t, s) => wordsToKeys(goldWords)(ctx, u, share, t, s, next.s) });
  return { ...way, fn(ctx, u, ...rest) {
    Object.assign(homeShot, { leaves: lin(0, 0.2, u) });
    Object.assign(calcShot, { words: lin(0.86, 1, u) });
    way.fn(ctx, u, ...rest);
    Object.assign(homeShot, { leaves: 0 });
    Object.assign(calcShot, { words: 1 });
  } };
};

const softly = (u) => u * u * (3 - 2 * u);
/** The office shrinks into one of the tall windows of the hall. As long as the window is huge, a clean wall and a clean frame cover the grain round it */
const seenThrough = (next) => outOf((t) => frontWindow(t, next.s), { lead: 0.5, dur: 1.35, ease: softly, rim(ctx, open, share) {
  const [x0, y0, x1, y1] = [open[0][0], open[0][1], open[2][0], open[2][1]];
  const wide = (x1 - x0) * 0.085;
  const wall = (edge, look) => form(ctx, (q) => { q.rect(-10, -10, W + 20, H + 20); q.moveTo(x0 - edge, y0 - edge); q.lineTo(x0 - edge, y1 + edge); q.lineTo(x1 + edge, y1 + edge); q.lineTo(x1 + edge, y0 - edge); q.closePath(); }, look);
  ctx.save();
  ctx.globalAlpha *= lin(0.3, 0.62, share);
  wall(0, '#4a3450');
  wall(wide, '#805a68');
  ctx.restore();
} });

/** The board that turns over is the only one: the land under it has none on this way */
const boardStays = (next, s) => {
  const way = unfolds({ from: plankBox, to: boardBox, paint: boardTurns, fade: [0.58, 0.82], lead: 0.25, dur: 1.05 })(next, s);
  return { ...way, fn(ctx, u, ...rest) { landShot.gone = u > 0.14; way.fn(ctx, u, ...rest); landShot.gone = false; } };
};

/** Every picture a little deeper into the morning, so that the eye can rest: share = how much of its light stays, more in the middle and less towards the edges */
const calm = (shot, share, lights) => (ctx, t, s) => {
  shot(ctx, t, s);
  const dusk = ctx.createRadialGradient(W / 2, 500, 240, W / 2, 500, 1180);
  for (const [at, less] of [[0, 0.35], [0.45, 0.8], [1, 1.5]]) dusk.addColorStop(at, rgba('#191340', (1 - share) * less));
  ctx.save();
  Object.assign(ctx, { globalCompositeOperation: 'source-atop', fillStyle: dusk });
  ctx.fillRect(-W, -H, 3 * W, 3 * H); // wide, for the ways on which the picture is seen smaller
  ctx.restore();
  lights?.(ctx, t, s); // what shines through the dusk
};

export default () => [
  { id: 'S.42', draw: calm(hallShot, 0.95), out: pan({ to: 'right', lead: 0.45, dur: 1.0 }) },
  { id: 'S.43', draw: calm(deskShot, 0.88), out: seenThrough },
  { id: 'S.44', draw: calm(gateShot, 0.83), out: through(openGate, { lead: 0.35, dur: 0.95 }) },
  { id: 'S.45', draw: calm(ticketShot, 0.76), out: cardStays },
  { id: 'S.46', draw: calm(doorShot, 0.95), out: becomes({ from: badgeAtDoor, to: badgeAtReader, paint: onlyBadge, fade: [0.6, 0.97], lead: 0.5, dur: 1.35 }) },
  { id: 'S.48', draw: readerShot, out: through(lampBox, { lead: 0.45, dur: 1.25, fade: [0.02, 0.5] }) },
  { id: 'S.50', draw: calm(insideShot, 0.6), out: unfolds({ from: carriedBox, to: seatBox, paint: boxOnItsWay, lead: 0.4, dur: 1.0 }) },
  { id: 'S.52', draw: calm(driveShot, 0.62, headlights), out: unfolds({ from: lightBox, to: lockBox, paint: lightToLock, lead: 0.42, dur: 0.78 }) },
  { id: 'S.54', draw: keyShot, out: doorOpens({ lead: 0.32, dur: 1.2 }) },
  { id: 'S.55', draw: calm(homeShot, 0.8), out: goldStays },
  { id: 'S.59', draw: calcShot, out: through(holeOfO, { lead: 0.35, dur: 0.95 }) },
  { id: 'S.61', draw: calm(selfShot, 0.95), out: unfolds({ from: brochureBox, to: doorBox, paint: brochureToDoor, lead: 0.3, dur: 0.95 }) },
  { id: 'S.64', draw: reallyShot, out: through(gapBox, { lead: 0.35, dur: 0.95 }) },
  { id: 'S.65', draw: calm(yearsShot, 0.7), out: pan({ to: 'right', lead: 0.45, dur: 0.95 }) },
  { id: 'S.67', draw: calm(youShot, 0.62), out: pan({ to: 'down', lead: 0.45, dur: 0.95 }) },
  { id: 'S.71', draw: calm(questionShot, 0.95), out: pan({ to: 'up', lead: 0.4, dur: 1.0 }) },
  { id: 'S.74', draw: calm(landShot, 0.54), out: boardStays },
  { id: 'S.76', draw: calm(makingShot, 0.6), out: staysOn({ dir: [0, -1], lead: 0.45, dur: 1.2, flags: [[makingShot, 'note'], [endShot, 'gone']], carry: noteOnItsWay(endNote) }) },
  { id: 'S.78', pre: -2.75, draw: calm(endShot, 0.72) },
];
