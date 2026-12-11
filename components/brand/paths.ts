/**
 * Geometry of the MR monogram and the MOHSIN wordmark.
 * The files in public/brand and the favicons are drawn from these same paths.
 */

/** 48 x 48 tile with a cut top-right corner. */
export const TILE = "M12 0H34L48 14V36A12 12 0 0 1 36 48H12A12 12 0 0 1 0 36V12A12 12 0 0 1 12 0Z";

/** M, then the bowl of the R. The M's right stem is also the R's stem. */
export const MONOGRAM =
  "M9.8 14H14.9L18 18.4L21.1 14H26.2V34H21.8V20.6L18 26L14.2 20.6V34H9.8ZM25.8 14H31A7 7 0 0 1 31 28H25.8V23.6H31A2.6 2.6 0 0 0 31 18.4H25.8Z";

/** Leg of the R, drawn in the accent colour. */
export const LEG = "M28.2 28H33.6L38.2 34H32.8Z";

export const WORDMARK_VIEWBOX = "0 0 106.8 20";

/** M, O, H, I and N as solid shapes. */
export const WORDMARK_FILL =
  "M0 0H4.6L9 6.6L13.4 0H18V20H14.4V6.2L9 14.2L3.6 6.2V20H0ZM32 0A10 10 0 1 1 32 20A10 10 0 1 1 32 0ZM32 3.6A6.4 6.4 0 1 0 32 16.4A6.4 6.4 0 1 0 32 3.6ZM46 0H49.6V8.2H58V0H61.6V20H58V11.8H49.6V20H46ZM83 0H86.6V20H83ZM90.8 0H94.8L103.2 13V0H106.8V20H102.8L94.4 7V20H90.8Z";

/** The S, drawn as a 3.6 wide stroke. */
export const WORDMARK_S =
  "M76.8 4.2C75.7 2.6 73.9 1.8 71.9 1.8C69.1 1.8 67.3 3.4 67.3 5.7C67.3 11.1 77.1 8.8 77.1 14.3C77.1 16.7 75.1 18.2 72.2 18.2C69.7 18.2 67.8 17.2 66.7 15.5";
