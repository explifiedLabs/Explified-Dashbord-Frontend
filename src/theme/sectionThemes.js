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

// UserData Theme - Vibrant Cyan identity
export const USERS_DARK = '#0891B2';
export const USERS_MID = '#06B6D4';
export const USERS_LIGHT = '#22D3EE';
export const USERS_GRADIENT_HERO = `linear-gradient(135deg, ${USERS_DARK}, ${USERS_MID})`;

// VTracker Theme - Deep Emerald identity & full green palette
export const VTRACK_DARK = '#064E3B';
export const VTRACK_MID = '#059669';
export const VTRACK_LIGHT = '#10B981';
export const VTRACK_SOFT = '#D1FAE5';
export const VTRACK_GRADIENT_HERO = `linear-gradient(135deg, ${VTRACK_DARK}, ${VTRACK_MID})`;

// Flagship Theme - Deep Indigo identity
export const FLAG_DARK = '#3730A3';
export const FLAG_MID = '#4338CA';
export const FLAG_LIGHT = '#6366F1';
export const FLAG_GRADIENT_HERO = `linear-gradient(135deg, ${FLAG_DARK}, ${FLAG_MID})`;

/** Connected apps hub — ties to brand but readable as “wiring” neutral */
export const INTEGRATION_ACCENT = BRAND_MID;
export const INTEGRATION_ACCENT_SOFT = `${BRAND_TINT_3}33`;
export const INTEGRATION_GRADIENT_BAR = `linear-gradient(to right, ${BRAND_MID}, ${BRAND_TINT_3})`;
