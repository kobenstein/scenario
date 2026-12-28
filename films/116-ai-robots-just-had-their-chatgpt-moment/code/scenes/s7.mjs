// Station 7, trust both and the test, 7.01 to 7.14. It ends in the hard cut of a commercial break.
import road from '../lib/s7-road.mjs';
import springs, { boxToSprings, clothToTicket } from '../lib/s7-springs.mjs';
import trades, { chalkSpot, ticketAt } from '../lib/s7-trades.mjs';
import car, { chalkToRoad } from '../lib/s7-car.mjs';
import week, { carToWeek } from '../lib/s7-week.mjs';

export default (T) => [...road(T, boxToSprings), ...springs(T, clothToTicket(ticketAt)), ...trades(T, chalkToRoad(chalkSpot)), ...car(T, carToWeek), ...week(T)];
