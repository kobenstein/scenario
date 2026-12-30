// Chapter 5, first part, 12:28 to 13:11: the pay is not gone. Somebody has it now.
import { pan } from '../lib/signs.mjs';
import { through } from '../lib/s2_ways.mjs';
import { glassShot, hatchOutline, poolOutline, posterShot, searchShot } from '../lib/s5a_search.mjs';
import { beltShot, wageOutline } from '../lib/s5a_belt.mjs';
import { billShot, ownerShot, pipeOutline, quoteShot } from '../lib/s5a_pipe.mjs';
import { betweenPanes, doorsShot } from '../lib/s5a_doors.mjs';

export default (T) => [
  { id: '5.01', draw: searchShot, out: through(poolOutline, { lead: 0.45, dur: 1.15 }) },
  { id: '5.02', draw: posterShot, out: pan({ to: 'right', lead: 0.4, dur: 1.05 }) },
  { id: '5.04', draw: glassShot, out: through(hatchOutline, { lead: 0.55, dur: 1.35 }) },
  { id: '5.07', draw: beltShot, out: through(wageOutline, { lead: 0.45, dur: 1.1 }) },
  { id: '5.11', draw: billShot, out: through(pipeOutline, { lead: 0.45, dur: 1.15 }) },
  { id: '5.12', draw: quoteShot, out: pan({ to: 'left', lead: 0.45, dur: 1.15 }) },
  { id: '5.14', draw: ownerShot, out: pan({ to: 'down', lead: 0.4, dur: 1.1 }) },
  { id: '5.16', draw: doorsShot, out: betweenPanes },
];
