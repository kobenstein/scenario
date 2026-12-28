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
import { backToYou, birdsToBall, boxScene, lapScene } from '../lib/s4b_boxes.mjs';
import { cardToWall, earScene, paperToWall, stringScene, wallToCard } from '../lib/s4b_ear.mjs';
import { reelScene, stringToTape } from '../lib/s4b_reels.mjs';
import { campScene, reelsToTents } from '../lib/s4b_tents.mjs';
import { askScene, deskScene, tentToLamp } from '../lib/s4b_desk.mjs';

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
  { id: '4.37', draw: birdScene, out: birdsToBall }, // and 4.38, 4.39
  { id: '4.40', draw: boxScene, out: backToYou }, // and 4.41
  { id: '4.42', draw: lapScene, out: paperToWall },
  { id: '4.43', draw: earScene, out: wallToCard }, // 4.44 is the interview in stageC8()
  { id: '4.45', pre: 0.76, screen: [1082, 92, 716], fromClip: cardToWall, draw: stringScene, out: stringToTape },
  { id: '4.46', draw: reelScene, out: reelsToTents },
  { id: '4.47', draw: campScene, out: tentToLamp }, // and 4.48
  { id: '4.49', draw: deskScene },
  { id: '4.55', draw: askScene, out: (next) => next.wayIn },
];
