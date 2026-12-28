// The hook, 0:00 to 1:47: thirty pictures that say why this film matters to you.
// Each file in lib/ holds the pictures of one thought. The list below is the order in which they are seen.
import * as evening from '../lib/hook-evenings.mjs';
import giantAtYourStove from '../lib/hook-kitchen.mjs';
import robotEverywhere from '../lib/hook-wave.mjs';
import neverSaidTheExperts from '../lib/hook-sure.mjs';
import houseHeNeverSaw from '../lib/hook-house.mjs';
import realFootage from '../lib/hook-proof.mjs';
import handThatLearns from '../lib/hook-coffee.mjs';
import oldProblem from '../lib/hook-mind.mjs';
import oneNumber from '../lib/hook-now.mjs';

const opening = { ...giantAtYourStove, out: evening.panToLid }; // his pan becomes the lid of the next picture
const thoughts = [opening, evening.default, robotEverywhere, neverSaidTheExperts, houseHeNeverSaw, realFootage, handThatLearns, oldProblem, oneNumber];

export default () => thoughts.flat();
