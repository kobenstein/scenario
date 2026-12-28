// Part 4b, rows 4.25 to 4.55: place one. A fine line round one spot, the people who carry such a scan home, and what may come of it.
import { gateScene, wayIn } from '../lib/s4b_gate.mjs';
import { cards, punchOut } from '../lib/s4b_cards.mjs';
import { backToRoof, body, cardToLeaf, firstPicture } from '../lib/s4b_body.mjs';
import { lotScene, ovalToO } from '../lib/s4b_lot.mjs';
import { barToCounter, counterScene } from '../lib/s4b_counter.mjs';
import { ovalToWindow, trainScene } from '../lib/s4b_train.mjs';
import { fourScene, trainToCorridor } from '../lib/s4b_four.mjs';
import { hammockScene, moonToSun } from '../lib/s4b_hammock.mjs';
import { birdScene, cordsToWires } from '../lib/s4b_birds.mjs';

export default () => [
  { id: '4.25', wayIn, draw: gateScene, out: punchOut }, // 4.26 and 4.27 go on in the same picture
  { id: '4.28', draw: cards, out: cardToLeaf },
  { id: '4.29', draw: body, out: backToRoof },
  { id: '4.30', draw: firstPicture, out: ovalToO },
  { id: '4.31', draw: lotScene, out: barToCounter },
  { id: '4.32', draw: counterScene, out: ovalToWindow },
  { id: '4.33', draw: trainScene, out: trainToCorridor },
  { id: '4.34', draw: fourScene, out: moonToSun }, // and 4.35
  { id: '4.36', draw: hammockScene, out: cordsToWires },
  { id: '4.37', draw: birdScene }, // and 4.38, 4.39
];
