// What moves so quickly inside a picture of station 2 that sharp frames would stutter. The final render gives it motion blur (`fast` in scenes/s2.mjs), as it does by itself with every way from one picture into the next.
// Each of them is a list of [from, to] in seconds of the film, hung on the words of its own row. Where one ride goes on over several rows, every row has its share. Measured in a preview with optical flow: a quarter of the picture moves by more than 14 px a frame, or a twentieth by more than 42.
export const quick = {
  // up from the tower to its rings, until your hand has the plane
  '2.01': (s) => [[s.a + 0.1, s.w('plane')]],
  // back from the letters, until we see on whose skin they are
  '2.02': (s) => [[s.w('one'), s.w('person') + 0.12]],
  // back from the bottle to the whole crowd
  '2.03': (s) => [[s.w('vaccine') + 0.04, s.w('would') + 0.24]],
  // close to the rim of the machine, then your arm wipes the dust off, twice
  '2.05': (s) => [[s.w("isn't") + 0.08, s.w('new') + 0.04]],
  '2.06': (s) => [[s.w('version') - 0.2, s.w('was')], [s.w('ten') + 0.02, s.w('years') + 0.28]],
  // down from the ring in the sky to your house, then back from it until you stand before it
  '2.07': (s) => [[s.w('since') + 0.75, s.b]],
  '2.08': (s) => [[s.a, s.w('nine')]],
  '2.09': (s) => [[s.w('getting'), s.w('crowded') + 0.46]],
  // from the bulb in his hand along the row, until he stands there himself
  '2.10': (s) => [[s.w('had') - 0.26, s.w('if') + 0.03]],
  // past the camera on its tripod to the window, then up to him
  '2.13': (s) => [[s.w('got') - 0.06, s.w('it') + 0.32], [s.w('it') + 0.64, s.b]],
  '2.14': (s) => [[s.a, s.w('Weber') + 0.2]],
  // a year ring flies past us, and behind it the ring of the one day
  '2.16': (s) => [[s.w('and') + 0.02, s.w('the') - 0.04]],
  // along the row to its dark end, then back past the lever
  '2.17': (s) => [[s.w('answer') - 0.05, s.w('was') - 0.16]],
  '2.18': (s) => [[s.w('FDA') + 0.3, s.w('until') + 0.05]],
  // the kick, after the pebble to the cyan row and along it, then up over the grass to the people behind it
  '2.19': (s) => [[s.w('angry') - 0.2, s.w('angry') + 0.14], [s.w('that') + 0.18, s.b]],
  '2.20': (s) => [[s.a, s.w('computer') + 0.32], [s.w('ten') + 0.1, s.w('ago') + 0.42], [s.w('ago') + 0.62, s.b]],
  '2.21': (s) => [[s.a, s.a + 0.43]],
  // over to the closed runway
  '2.22': (s) => [[s.w('this') + 0.16, s.b]],
  '2.23': (s) => [[s.a, s.w('days') + 0.15]],
  // from both groups down to the woman in the white coat
  '2.25': (s) => [[s.b - 0.08, s.b]],
  '2.26': (s) => [[s.a, s.w('nobody') - 0.48]],
  // on along the trails until they part, and to the machine with its tape
  '2.29': (s) => [[s.w('all') + 0.26, s.b]],
  '2.30': (s) => [[s.a, s.w('the') + 0.1]],
  // the camera sinks to the side, into the grass
  '2.33': (s) => [[s.w('that') - 0.06, s.w('protects') + 0.34]],
  // down to the road, then along it from the couch to the microscope
  '2.37': (s) => [[s.w('no') - 0.1, s.w('gets') - 0.12], [s.w('treated') + 0.33, s.w('nothing') + 0.3]],
  // up out of the grass until we stand before the two rings
  '2.39': (s) => [[s.w('wait') - 0.15, s.w('like') + 0.05]],
  // seven signatures and seven landings, then out of the window to the last plane, until we stand before its hold
  '2.40': (s) => [[s.w('every') + 0.19, s.w('tonight') + 0.44], [s.w("couldn't") + 0.05, s.b]],
  '2.41': (s) => [[s.a, s.w('for') - 0.05]],
};
