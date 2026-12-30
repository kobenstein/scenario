// Station 1, 1.01 to 1.20: the number. How it is measured, how the table grows from one plate to fifty-one, and why that is little and much at the same time.
import { calmed } from '../lib/s1.mjs';
import measure from '../lib/s1-measure.mjs';
import { cardToTable, growingTable, levine, tenfold } from '../lib/s1-table.mjs';
import { chores, plateToLid } from '../lib/s1-chore.mjs';
import { hemToFridge, home } from '../lib/s1-home.mjs';
import { inTheHall, ringToPlate } from '../lib/s1-hall.mjs';

export default () => [
  ...measure(cardToTable),
  { ...growingTable, out: plateToLid },
  ...chores(),
  tenfold,
  { ...levine, out: hemToFridge },
  ...home(ringToPlate),
  ...inTheHall,
].map(calmed);
