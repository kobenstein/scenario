// Chapter 3, first half, 5:01 to 7:57: a poster in Geneva, four people who got money every month, and the mean way to do the math.
import { openInto } from '../../../../bausatz/index.mjs';
import { outOf, through } from '../lib/s2_ways.mjs';
import { ALBUM_SCREEN, albumShot, heatherOutline, pageOutline, standsShot } from '../lib/s3a_album.mjs';
import { billOutline, garageShot, pastTheGate } from '../lib/s3a_garage.mjs';
import { armShot, roomShot, vineEnd, wedgeOutline } from '../lib/s3a_heather.mjs';
import { curtainOutline, lampLight, mapShot, stocktonGlow } from '../lib/s3a_map.mjs';
import { countryShot, homeRoof, noteOutline, pinboardShot, plateOutline, rulerShot, signsShot, tipOver } from '../lib/s3a_nikisha.mjs';
import { mirrorShot } from '../lib/s3a_mirror.mjs';
import { boardOutline, meanShot, ringHole, ringsShot, sillShot } from '../lib/s3a_plan.mjs';
import { calm } from '../lib/s3a_parts.mjs';
import { closeShot, elseStrip, noBallot, PHONE_RECT, SHEET, squareShot, voteShot } from '../lib/s3a_poster.mjs';
import { doorOutline, flapOutline, gapShot, HALL_SCREEN, lectureShot, mailboxShot } from '../lib/s3a_tomas.mjs';

export default (T) => [
  { id: '3.01', pre: T.G('Somebody had already') - T.MR(2), draw: calm(closeShot, [1300, 380], { reach: 1500 }), out: openInto(PHONE_RECT) },
  { id: '3.04', screen: SHEET, draw: calm(voteShot, [1000, 400]), out: through(noBallot, { lead: 0.45, dur: 1.1 }) },
  { id: '3.06', draw: calm(squareShot, [1040, 440]), out: through(elseStrip, { lead: 0.4, dur: 1.05 }) },
  { id: '3.08', draw: mirrorShot, out: outOf(curtainOutline, { lead: 0.3, dur: 1.0 }) },
  { id: '3.12', draw: mapShot, out: through(stocktonGlow, { lead: 0.45, dur: 1.15, rim: lampLight, meet: [130, 124] }) },
  { id: '3.16', draw: calm(mailboxShot, [1500, 460]), out: through(flapOutline, { lead: 0.4, dur: 1.05 }) },
  { id: '3.17', draw: calm(gapShot, [1350, 420]), out: through(doorOutline, { lead: 0.4, dur: 1.05 }) },
  { id: '3.20', draw: lectureShot, out: openInto(HALL_SCREEN) },
  { id: '3.22', screen: ALBUM_SCREEN, draw: calm(albumShot, [1240, 460]), out: through(pageOutline, { lead: 0.35, dur: 1.05 }) },
  { id: '3.24', draw: standsShot, out: through(heatherOutline, { lead: 0.3, dur: 1.0 }) },
  { id: '3.27', draw: roomShot, out: through(wedgeOutline, { lead: 0.4, dur: 1.1 }) },
  { id: '3.29', draw: calm(armShot, [900, 480], { reach: 1150 }), out: through(vineEnd, { lead: 0.3, dur: 1.1 }) },
  { id: '3.31', draw: calm(countryShot, [1350, 480], { reach: 1500 }), out: outOf(homeRoof, { lead: 0.35, dur: 1.1 }) },
  { id: '3.33', draw: calm(rulerShot, [900, 500], { reach: 1250 }), out: tipOver },
  { id: '3.35', draw: calm(signsShot, [1050, 330], { reach: 1100 }), out: outOf(noteOutline, { lead: 0.35, dur: 1.05 }) },
  { id: '3.36', draw: calm(pinboardShot, [960, 470], { reach: 1300 }), out: through(plateOutline, { lead: 0.35, dur: 1.1 }) },
  { id: '3.38', draw: calm(sillShot, (t, s) => (t < s.r('3.40') ? [820, 460] : [820 + 340 * Math.min(1, (t - s.r('3.40')) / 3), 460 + 120 * Math.min(1, (t - s.r('3.40')) / 3)]), { reach: 1100 }), out: through(boardOutline, { lead: 0.35, dur: 1.05 }) },
  { id: '3.42', draw: calm(ringsShot, [1180, 470], { reach: 1150 }), out: through(ringHole, { lead: 0.35, dur: 1.05 }) },
  { id: '3.43', draw: calm(meanShot, [760, 460]), out: outOf(() => billOutline, { lead: 0.35, dur: 1.1 }) },
  { id: '3.48', draw: garageShot, out: pastTheGate },
];
