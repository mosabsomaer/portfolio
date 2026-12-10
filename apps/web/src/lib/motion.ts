// Visitors who ask for reduced motion still get fades, but nothing moves or staggers.
// Opacity changes are fine for motion sensitivity; sliding is what causes discomfort.
export const reduceMotion = matchMedia(
	"(prefers-reduced-motion: reduce)",
).matches;

/** Distance to slide in px, or 0 when motion is reduced. */
export const slide = (px: number) => (reduceMotion ? 0 : px);
