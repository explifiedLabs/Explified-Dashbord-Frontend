/**
 * Per-section visual identity. Dashboard uses company teal (`brandColors`);
 * YouTube leans YouTube red; User directory uses its own indigo family.
 */
import { BRAND_MID, BRAND_TINT_3 } from './brandColors';

/** YouTube — red-forward (recognizable vs default brand teal) */
export const YT_RED = '#FF0000';
export const YT_RED_DARK = '#CC0000';
export const YT_RED_DEEP = '#990000';
export const YT_RED_SOFT = '#FFEBEE';
export const YT_RED_BORDER = '#FFCDD2';
export const YT_GRADIENT = `linear-gradient(135deg, ${YT_RED_DARK}, ${YT_RED})`;
export const YT_GRADIENT_HERO = `linear-gradient(145deg, ${YT_RED_DEEP}, ${YT_RED})`;
export const YT_CHART_FILL = `linear-gradient(180deg, ${YT_RED}55, ${YT_RED}00)`;

// UserData Theme - Preserving original dark blue analytics style independently
export const USERS_DARK = '#063E47';
export const USERS_MID = '#55A0A9';
export const USERS_LIGHT = '#55B1CA';
export const USERS_TINT_1 = '#70AEB9';
export const USERS_TINT_2 = '#6BB2BD';
export const USERS_TINT_3 = '#65B2CB';
export const USERS_TINT_4 = '#5BB1CA';
export const USERS_DEEP = '#0d4a54';
export const USERS_GRADIENT_HERO = `linear-gradient(135deg, ${USERS_DARK}, ${USERS_MID})`;
export const USERS_GRADIENT_BAR = `linear-gradient(to right, ${USERS_DARK}, ${USERS_TINT_3})`;
/** Connected apps hub — ties to brand but readable as “wiring” neutral */
export const INTEGRATION_ACCENT = BRAND_MID;
export const INTEGRATION_ACCENT_SOFT = `${BRAND_TINT_3}33`;
export const INTEGRATION_GRADIENT_BAR = `linear-gradient(to right, ${BRAND_MID}, ${BRAND_TINT_3})`;
