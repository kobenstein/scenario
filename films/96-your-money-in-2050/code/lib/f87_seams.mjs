// Film 96 · SEAM PICTURES between builders (owned by the LEAD; the file keeps its #87 name). At a seam the earlier chunk ENDS on exactly
// this call and the later chunk STARTS on exactly this call (identical frame, so the boundary is a plain `cut` nobody can see). Both sides
// import from here; never import private parts of another builder's chunk. docs/BRIEF-builders.md §4.
// All three seams are the same picture family: THE STATEMENT in its home position (STMT, right of centre) on stmtBack (the night with the
// landscape sunk low). Only the line states differ. The later chunk animates OUT of it (a line lights, the camera pushes into a row …).
import * as K from './f96_kit.mjs';
const { stmtBack, stmtHome, linesAt } = K;

// c01 → c02 (LEAD → B1) at A.01 − .35 s: "In the good version, your wage is still there". The statement with the WAGE line written (label +
// bar, warm .2), the four other slots empty (show 1, no label, no bar), the gold line ENOUGH TO LIVE WELL standing.
export const LINES_A01 = (() => { const L = linesAt('wage', { warm: .2 }); return L; })();
export function seamA01(ctx, t) { stmtBack(ctx, t); return stmtHome(ctx, t, { lines: LINES_A01, enough: 1 }); }

// c04 → c05 (B1 → B2) at D.01 − .35 s: "But doesn't that hand A.I. to the government?". WAGE + YOUR ACCOUNT + YOUR SHARE written, the share
// bar long and highlighted (hi .6, glowing tip), RENT and TOTAL still empty slots. B1's C.23 (share cards for every citizen) lands its cards
// on the share line and ends on exactly this; B2 lets a government building's shadow fall across the share line.
export const LINES_D01 = (() => { const L = linesAt('share', { warm: .6, bar: { share: .42 } }); L.share.hi = .6; L.share.edge = .6; L.total.bar = 0; return L; })();
export function seamD01(ctx, t) { stmtBack(ctx, t); return stmtHome(ctx, t, { lines: LINES_D01, enough: 1 }); }

// c07 → c08 (B2 → B3) at F.09 − .35 s: "And what does it cost?". All five lines written; the share bar SMALL (for years a top-up), rent small,
// the total short of the gold line (wage .34 + account .2 + share .1 − rent .12 = .52 < ENOUGH_AT .84), share row highlighted.
export const LINES_F09 = (() => { const L = linesAt('total', { warm: .6, bar: { share: .1 } }); L.share.hi = .5; return L; })();
export function seamF09(ctx, t) { stmtBack(ctx, t); return stmtHome(ctx, t, { lines: LINES_F09, enough: 1 }); }
