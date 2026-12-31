// Chapter 1, 1:29 to 2:10: you name an amount, the bills do not add up, and nobody talks about the math. Ends with a hard cut at the ad break.
import { comeOut, dive, pan, push, pushed } from '../lib/signs.mjs';
import { billsShot, drawersShot, frontsToBooths, lineGoesDown, writeShot } from '../lib/s1_bill.mjs';
import { debateShot, HOLE_AT, holeOutline, holeRect, speechShot, stageFloods, tubShot, wallRect, wallShot } from '../lib/s1_gap.mjs';

export default () => [
  { id: '1.01', draw: writeShot, out: { k: 'fn', lead: 0.55, dur: 1.15, fn: lineGoesDown } },
  { id: '1.04', draw: drawersShot, out: { k: 'fn', lead: 0.25, dur: 1, fn: frontsToBooths } },
  { id: '1.05', draw: push(billsShot, 0.045, [960, 470]), out: pan({ to: 'down', lead: 0.6, dur: 1.2 }) },
  { id: '1.08', draw: push(debateShot, 0.16, [960, 560]), out: { k: 'fn', lead: 0.5, dur: 1.5, fn: stageFloods } },
  { id: '1.11', draw: push(tubShot, 0.08, [1100, 560]), out: comeOut({ shape: holeOutline, rect: holeRect, lead: 0.55, dur: 1.2 }) },
  { id: '1.12', draw: push(speechShot, 0.15, HOLE_AT), out: dive({ shape: (t, s) => pushed(holeOutline, 0.15, HOLE_AT, t, s), rect: wallRect, lead: 0.55, dur: 1.2 }) },
  { id: '1.13', draw: wallShot },
];
