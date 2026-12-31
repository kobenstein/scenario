// Chapter 5, third part, 15:36 to 18:10: the plan adds up, and then two retired people fall through it.
import { benchPlace, closeShot, columnsLieDown, folkShot, turnBack } from '../lib/s5c_close.mjs';
import { comeHome, homeShot } from '../lib/s5c_home.mjs';
import { intoTheDoor, pieceOutline, receiptShot } from '../lib/s5c_receipt.mjs';
import { notesToBoards, pileAt, sawShot } from '../lib/s5c_saw.mjs';
import { pairOnStep, pileToSteps, stepsShot } from '../lib/s5c_steps.mjs';
import { addShot, freightShot, holdShot, mendShot, sitAgain } from '../lib/s5c_train.mjs';
import { balanceShot, ballotShot, lineToBoard, plansShot, tableShot, tableTop, votersAt } from '../lib/s5c_table.mjs';
import { edgeShot, passShot, pinToBall, underTheBoard, walkOff, workshopShot } from '../lib/s5c_walk.mjs';
import { pairPlace, streetShot } from '../lib/s5c_street.mjs';
import { boothsShot, notesAt, sitDown, toTheBooths, voteShot } from '../lib/s5c_vote.mjs';
import { pan } from '../lib/signs.mjs';
import { through } from '../lib/s2_ways.mjs';
import { bothColumns, enoughShot, lanesStandUp, sumsShot } from '../lib/s5c_sums.mjs';

export default () => [
  { id: '5.60', draw: sumsShot, out: lanesStandUp },
  { id: '5.62', draw: enoughShot, out: columnsLieDown(bothColumns) },
  { id: '5.64', draw: closeShot, out: turnBack },
  { id: '5.66', draw: folkShot, out: comeHome(benchPlace, folkShot) },
  { id: '5.68', draw: homeShot, out: intoTheDoor },
  { id: '5.74', draw: receiptShot, out: through(pieceOutline, { lead: 0.5, dur: 1.15 }) },
  { id: '5.78', draw: streetShot, out: sitDown(pairPlace, streetShot) },
  { id: '5.82', draw: voteShot, out: toTheBooths },
  { id: '5.83', draw: boothsShot, out: notesToBoards(notesAt) },
  { id: '5.87', draw: sawShot, out: pileToSteps(pileAt) },
  { id: '5.89', draw: stepsShot, out: sitAgain(pairOnStep, stepsShot) },
  { id: '5.93', draw: mendShot, out: pan({ to: 'right', lead: 0.45, dur: 1.1 }) },
  { id: '5.94', draw: freightShot, out: pan({ to: 'down', lead: 0.4, dur: 1.05 }) },
  { id: '5.95', draw: addShot, out: pan({ to: 'up', lead: 0.45, dur: 0.9 }) },
  { id: '5.96', draw: holdShot, out: pan({ to: 'right', lead: 0.55, dur: 0.95 }) },
  { id: '5.98', draw: tableShot, out: through(tableTop, { lead: 0.3, dur: 1.1 }) },
  { id: '5.99', draw: plansShot, out: lineToBoard },
  { id: '5.101', draw: balanceShot, out: pan({ to: 'down', lead: 0.45, dur: 1.05 }) },
  { id: '5.103', draw: ballotShot, out: walkOff(votersAt, ballotShot) },
  { id: '5.104', draw: passShot, out: pan({ to: 'right', lead: 0.5, dur: 1.15 }) },
  { id: '5.105', draw: edgeShot, out: underTheBoard },
  { id: '5.108', draw: workshopShot, out: pinToBall() },
];
