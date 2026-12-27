// 1:01–3:42 · Are the years real? From the mill of the man who told us to sleep to the tower that holds the nine years.
import { cardTable, ringToTable } from '../lib/s1_cards.mjs';
import { evenings, lampsMultiply } from '../lib/s1_evenings.mjs';
import { fromFenceToTower, tiltDown } from '../lib/s1_fence.mjs';
import { friday, toTheLastLamp } from '../lib/s1_friday.mjs';
import { lumber, throughTheDoor } from '../lib/s1_kite.mjs';
import { kiteToSail, ontoTheShelf, sting, workshop } from '../lib/s1_bottle.mjs';
import { mastToPencil, page } from '../lib/s1_kitchen.mjs';
import { theMill } from '../lib/s1_mill.mjs';
import { loopToHedge, overYourHouse } from '../lib/s1_overhouse.mjs';
import { cardToHand, seen } from '../lib/s1_seen.mjs';
import { caliper } from '../lib/s1_caliper.mjs';
import { lightToJuly } from '../lib/s1_daybreak.mjs';
import { clarksGarden, ringToWindow } from '../lib/s1_garden.mjs';
import { intoTheHall, lectureHall } from '../lib/s1_hall.mjs';
import { discToRing, markToClay, potter } from '../lib/s1_potter.mjs';
import { quick } from '../lib/s1_quick.mjs';
import { july } from '../lib/s1_skywriting.mjs';
import { prizeToEngine, takeOff } from '../lib/s1_takeoff.mjs';

export default () => [
  { id: '1.01', draw: theMill, fast: quick.mill, out: ringToTable },
  { id: '1.03', draw: cardTable, fast: quick.cards, out: cardToHand },
  { id: '1.06', draw: seen, out: lampsMultiply },
  { id: '1.07', draw: evenings, out: toTheLastLamp },
  { id: '1.08', draw: friday, fast: quick.friday, out: throughTheDoor },
  { id: '1.10', draw: lumber, out: kiteToSail },
  { id: '1.11', draw: workshop, out: ontoTheShelf },
  { id: '1.12', draw: sting, fast: quick.sting, out: mastToPencil },
  { id: '1.14', draw: page, out: loopToHedge },
  { id: '1.17', draw: overYourHouse, fast: quick.house, out: lightToJuly },
  { id: '1.19', draw: july, fast: quick.july, out: markToClay },
  { id: '1.28', draw: potter, out: discToRing },
  { id: '1.29', draw: caliper, fast: quick.caliper, out: ringToWindow },
  { id: '1.32', draw: clarksGarden, fast: quick.garden, out: intoTheHall },
  { id: '1.35', draw: lectureHall, fast: quick.hall, out: prizeToEngine },
  { id: '1.38', draw: takeOff, fast: quick.takeOff, out: tiltDown },
  { id: '1.39', draw: fromFenceToTower, fast: quick.tower },
];
