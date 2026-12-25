// 3:41–6:22 · One of the nine planes is taken out of its ring: a medicine for one person. The wait that protects, and the paper that only lies on a desk.
import { skinPicture } from '../lib/s2_skin.mjs';
import { take } from '../lib/s2_take.mjs';

export default () => [
  { id: '2.01', pre: 1.4, draw: take }, // the picture changes exactly at the ad break, not at the first word
  { id: '2.02', draw: skinPicture },
];
