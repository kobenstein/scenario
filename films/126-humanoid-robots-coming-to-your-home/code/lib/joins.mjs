// The ways across the borders between two build parts. joins['2.28'] is the `out` of shot 2.28 into the first shot of the next part.
// They live here because the part that is built second writes them, without touching the scenes of the other one.
// A border without an entry is a hard cut. That is right for the five ad breaks and for the clips.
export const joins = {};
