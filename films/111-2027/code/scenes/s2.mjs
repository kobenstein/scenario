// 3:41–6:22 · One of the nine planes is taken out of its ring: a medicine for one person. The wait that protects, and the paper that only lies on a desk.
import { cabinetPicture, glassCloses } from '../lib/s2_cabinet.mjs';
import { crowdPicture, lettersRunOut } from '../lib/s2_crowd.mjs';
import { dust, mirrorIsTheMachine } from '../lib/s2_dust.mjs';
import { glowIsALamp, skinPicture } from '../lib/s2_skin.mjs';
import { take } from '../lib/s2_take.mjs';

export default () => [
  { id: '2.01', pre: 1.4, draw: take, out: glowIsALamp }, // the picture changes exactly at the ad break, not at the first word
  { id: '2.02', draw: skinPicture, out: lettersRunOut },
  { id: '2.03', draw: crowdPicture, out: glassCloses },
  { id: '2.04', draw: cabinetPicture, out: mirrorIsTheMachine },
  // 2.05 and 2.06 are one picture
  { id: '2.05', draw: dust },
  { id: '2.06', draw: dust },
];
