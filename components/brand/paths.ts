/**
 * Geometry of the MR monogram. The files in public/brand and the favicons are drawn from
 * these same paths; the name beside it is text (see Logo.tsx) and outlines in scripts/build-assets.py.
 */

/** 48 x 48 tile with a cut top-right corner. */
export const TILE = "M12 0H34L48 14V36A12 12 0 0 1 36 48H12A12 12 0 0 1 0 36V12A12 12 0 0 1 12 0Z";

/** M, then the bowl of the R. The M's right stem is also the R's stem. */
export const MONOGRAM =
  "M9.8 14H14.9L18 18.4L21.1 14H26.2V34H21.8V20.6L18 26L14.2 20.6V34H9.8ZM25.8 14H31A7 7 0 0 1 31 28H25.8V23.6H31A2.6 2.6 0 0 0 31 18.4H25.8Z";

/** Leg of the R, drawn in the accent colour. */
export const LEG = "M28.2 28H33.6L38.2 34H32.8Z";
