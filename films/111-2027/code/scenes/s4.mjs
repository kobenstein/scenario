// Station 4 · 9:40 to 12:50 · You are slow, and that is the best news: the one everybody has to wait for gets to decide.
import { blossomOpens, lost } from '../lib/s4_lost.mjs';

export default () => [
  { id: '4.01', pre: 1.4, draw: lost, out: blossomOpens },
];
