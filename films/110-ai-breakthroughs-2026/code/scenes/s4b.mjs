// Part 4b, rows 4.25 to 4.55: place one, the scan that every doctor had called fine. Every place lives in its own file, lib/s4b_*.mjs; here is only the order.
import { body, backToRoof, cardToLeaf, firstPicture } from '../lib/s4b_body.mjs';
import { birdScene, cordsToWires } from '../lib/s4b_birds.mjs';
import { backToYou, birdsToBall, boxScene, lapScene } from '../lib/s4b_boxes.mjs';
import { cards, punchOut } from '../lib/s4b_cards.mjs';
import { barToCounter, counterScene } from '../lib/s4b_counter.mjs';
import { askScene, deskScene, fileQuad, fullPage, tentToLamp } from '../lib/s4b_desk.mjs';
import { cardToWall, earScene, paperToWall, stringScene, wallToCard } from '../lib/s4b_ear.mjs';
import { fourScene, trainToCorridor } from '../lib/s4b_four.mjs';
import { gateScene, wayIn } from '../lib/s4b_gate.mjs';
import { hammockScene, moonToSun } from '../lib/s4b_hammock.mjs';
import { lotScene, ovalToO } from '../lib/s4b_lot.mjs';
import { reelScene, stringToTape } from '../lib/s4b_reels.mjs';
import { fileToList, freshToList, resultsScene, studyScene } from '../lib/s4b_study.mjs';
import { cubesScene, cubeToHand, grainsToTrail, trailScene, trailToCubes } from '../lib/s4b_sugar.mjs';
import { campScene, reelsToTents } from '../lib/s4b_tents.mjs';
import { ovalToWindow, trainScene } from '../lib/s4b_train.mjs';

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
  { id: '4.49', draw: deskScene, out: fileToList({ quad: fileQuad, page: fullPage, scene: deskScene }) },
  { id: '4.50', draw: studyScene, out: freshToList }, // and 4.51
  { id: '4.52', draw: resultsScene, out: grainsToTrail },
  { id: '4.53', draw: trailScene, out: trailToCubes },
  { id: '4.54', draw: cubesScene, out: cubeToHand },
  { id: '4.55', draw: askScene, out: (next) => next.wayIn },
];
