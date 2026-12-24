// world/look.mjs · film 113 · palette and materials. Colours come from the thumbnail (night blue, gold, one yellow raincoat).
// A material is a ramp: dark -> mid (sky light) -> lit (sun) -> hot. Never a new hue in a scene: take one of these.
export const C = { ink: '#060920', night: '#0a1034', navy: '#0e1846', blue: '#1f3a8e', sky: '#3558c4', gold: '#ffc23d', cream: '#fff4c2', amber: '#e58a1f', brown: '#7c4710', cyan: '#8fe6ff' };
export const MT = {
  hull: { dark: '#060a24', mid: '#1c3486', lit: '#ffb340', hot: '#fff0b0', amb0: .04, amb1: .62, side: .50, key: 1.5, wrap: .02, rim: .9, rimP: 3.2, stip: .75, stipA: .6 },
  hull2: { dark: '#080d2c', mid: '#2a49a8', lit: '#ffb340', hot: '#fff0b0', amb0: .05, amb1: .66, side: .55, key: 1.5, wrap: .02, rim: .9, rimP: 3.2, stip: .75, stipA: .6 },
  deck: { dark: '#0a1034', mid: '#2c4aa6', lit: '#ffb340', hot: '#fff0b0', amb0: .05, amb1: .6, side: .4, key: 1.1, wrap: .05, rim: .5, stip: .8 },
  rail: { dark: '#0c1238', mid: '#3a5cc0', lit: '#ffc760', hot: '#fff3c4', amb0: .05, amb1: .5, side: .5, key: 2.2, wrap: .25, rim: 1.6, rimP: 2, stip: .5 },
  stone: { dark: '#070b28', mid: '#233f98', lit: '#ffb040', hot: '#fff0b0', amb0: .04, amb1: .70, side: .42, key: 1.4, wrap: .04, rim: .9, rimP: 3, stip: .8, stipA: .7 },
  hill: { dark: '#0c1a58', mid: '#2c56cc', lit: '#6f8ee8', hot: '#ffd890', amb0: .0, amb1: .34, side: 1.0, key: .25, wrap: .3, rim: .15, stip: .8, stipA: .8, haze: .35, noShadow: 1 },
  lamp: { unlit: 1, emi: '#fff2b0', hot: '#ffc23d', stip: 0 }, pane: { unlit: 1, emi: '#ffd76a', hot: '#f0982a', stip: .3 }, paneDark: { dark: '#04071c', mid: '#0c1848', lit: '#ffb340', amb1: .5, key: .3 },
  coat: { dark: '#a35f0c', mid: '#f3ae22', lit: '#ffdf6a', hot: '#fff6c8', amb0: .16, amb1: .86, side: .45, key: 1.5, wrap: .15, rim: 1.4, rimP: 2.4, trans: .55, stip: .55, stipA: .5, haze: .2 },
  hair: { dark: '#070718', mid: '#1b1f4a', lit: '#ffb340', hot: '#ffe9a0', amb1: .5, side: .2, key: 1.2, rim: 1.6, rimP: 2.6, stip: .5, haze: .2 },
  dark: { dark: '#060a24', mid: '#17296e', lit: '#ffb340', hot: '#fff0b0', amb0: .04, amb1: .5, side: .3, key: 1.2, wrap: .0, rim: 1.2, rimP: 2.8, stip: .6, haze: .3 },
  oar: { dark: '#1a1230', mid: '#5b4a6a', lit: '#ffc85a', hot: '#fff3c4', amb1: .7, key: 1.6, wrap: .2, rim: 1.4, rimP: 2, stip: .4, haze: .3 },
  boat: { dark: '#0a0d2c', mid: '#24357e', lit: '#ffb340', hot: '#fff0b0', amb0: .05, amb1: .7, side: .35, key: 1.6, wrap: .05, rim: 1.1, rimP: 3, stip: .7, haze: .3, twoSided: 2 },
};
