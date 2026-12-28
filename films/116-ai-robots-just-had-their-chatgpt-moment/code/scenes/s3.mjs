// Station 3, the trick, 3.01 to 3.35. Every group of pictures stands in its own file, in the order in which they are seen. The clip 3.17 comes from scenes/clips.mjs.
import { answerShots } from '../lib/s3-answer.mjs';
import { lineShots } from '../lib/s3-bmw.mjs';
import { brooksShots, discToSun, pastTheEdge } from '../lib/s3-brooks.mjs';
import { factory } from '../lib/s3-factory.mjs';
import { doorsShut, partyShots } from '../lib/s3-party.mjs';

export default () => [
  ...factory(doorsShut),
  ...partyShots(discToSun),
  ...brooksShots(pastTheEdge({ way: -1 })),
  ...lineShots(pastTheEdge({ colour: '#33285f' })),
  ...answerShots,
];
