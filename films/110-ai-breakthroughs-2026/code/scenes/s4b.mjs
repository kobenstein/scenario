import { gateScene, wayIn } from '../lib/s4b_gate.mjs';
import { cards, punchOut } from '../lib/s4b_cards.mjs';
import { backToRoof, body, cardToLeaf, firstPicture } from '../lib/s4b_body.mjs';

export default () => [
  { id: '4.25', wayIn, draw: gateScene, out: punchOut },
  { id: '4.28', draw: cards, out: cardToLeaf },
  { id: '4.29', draw: body, out: backToRoof },
  { id: '4.30', draw: firstPicture },
];
