import React from 'react';
import {
  BRAND_DARK,
  BRAND_MID,
  DELTA_NEGATIVE,
  DELTA_NEGATIVE_BG,
  DELTA_POSITIVE,
  DELTA_POSITIVE_BG,
} from '../../theme/brandColors';

export default function MetricStatCard({
  icon: Icon,
  label,
  value,
  change,
  timeRange,
  isNegative = false,
  accentColor = BRAND_DARK,
  badgeColor = BRAND_MID,
}) {
  return (
    <div 
      className="overflow-hidden border-l-[6px] rounded-[12px] border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card p-4 shadow-[0_1px_0_rgba(28,31,40,0.02)]"
      style={{ borderLeftColor: accentColor }}
    >
      <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#1a1d23] dark:text-dark-text">
        <span className="inline-flex items-center gap-1.5">
          <Icon size={13} className="text-[#1a1d23] dark:text-dark-text" />
          {label}
        </span>
        <span
          className="rounded px-1.5 py-0.5 text-[10px] font-medium text-white"
          style={{ backgroundColor: badgeColor }}
        >
          {timeRange}
        </span>
      </div>
      <div className="text-[30px] font-bold leading-none tracking-[-0.7px] text-[#1a1d23] dark:text-dark-text">
        {value}
        <span
          className={`ml-2 rounded-[5px] px-1.5 py-0.5 align-middle text-[11px] font-semibold ${
            isNegative ? 'dark:bg-red-500/20 dark:text-red-300' : 'dark:bg-green-500/20 dark:text-green-300'
          }`}
          style={
            isNegative
              ? { backgroundColor: DELTA_NEGATIVE_BG, color: DELTA_NEGATIVE }
              : { backgroundColor: DELTA_POSITIVE_BG, color: DELTA_POSITIVE }
          }
        >
          {change}
        </span>
      </div>
    </div>
  );
}
