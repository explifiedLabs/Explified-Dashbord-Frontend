/**
 * Explified brand palette — use solids and tints in most UI;
 * reserve gradients for hero marks, primary nav, and selected charts.
 */
export const BRAND_DARK = '#569EA9';
export const BRAND_MID = '#57B1CD';
export const BRAND_LIGHT = '#5CB1CA';

export const BRAND_TINT_1 = '#66B4CD';
export const BRAND_TINT_2 = '#74B6BF';
export const BRAND_TINT_3 = '#75A9BB';
export const BRAND_TINT_4 = '#74B6BF';

/** Extra contrast for stacked / secondary emphasis */
export const BRAND_DEEP = '#305b61';

/** Positive (+) and negative (-) change indicators */
export const DELTA_POSITIVE = '#15803d';
export const DELTA_POSITIVE_BG = '#dcfce7';
export const DELTA_NEGATIVE = '#b91c1c';
export const DELTA_NEGATIVE_BG = '#fee2e2';

/** Gradients — use sparingly */
export const GRADIENT_HERO = `linear-gradient(135deg, ${BRAND_DARK}, ${BRAND_MID})`;
export const GRADIENT_HERO_LIGHT = `linear-gradient(135deg, ${BRAND_TINT_4}, ${BRAND_LIGHT})`;
export const GRADIENT_BAR = `linear-gradient(to right, ${BRAND_DARK}, ${BRAND_TINT_3})`;
export const GRADIENT_BAR_SOFT = `linear-gradient(to right, ${BRAND_MID}, ${BRAND_LIGHT})`;
