// Colours that change from night to lamp light without turning grey on the way.
import { mixHex } from '../../../../bausatz/index.mjs';

/** Cold to warm over plum: heat('#1a2464', '#f6cf62', 0..1) */
export const heat = (cold, warm, share) => {
  if (share <= 0) return cold;
  if (share >= 1) return warm;
  const middle = mixHex('#7a4258', warm, 0.35);
  return share < 0.45 ? mixHex(cold, middle, share / 0.45) : mixHex(middle, warm, (share - 0.45) / 0.55);
};
