// Station 9: the night shift. 9.01 to 9.21.
import { arcToRim, partCabin, throughGate } from '../lib/s9-cabin.mjs';
import { MOON, partDawn } from '../lib/s9-dawn.mjs';
import { moonToLamp, partEnd } from '../lib/s9-end.mjs';
import { crateTop, lastBox, partHall } from '../lib/s9-hall.mjs';
import { bookToScreen, partHands } from '../lib/s9-hands.mjs';
import { BOOK, boxToBox, GATE, partPast } from '../lib/s9-past.mjs';
import { partSnow } from '../lib/s9-snow.mjs';

export default () => [
  ...partSnow, ...partHall(boxToBox(lastBox, crateTop)), partPast.dusty, partPast.tired(arcToRim), // the hall, and what people no longer do in it
  ...partCabin(throughGate(GATE)), partPast.first(bookToScreen(BOOK)), //                              the woman, today and back then
  ...partHands, ...partDawn(moonToLamp(MOON)), //                                                      the surprises, and how one answer reaches every hall
  ...partEnd, //                                                                                       two people, and back to today
];
