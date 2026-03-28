import React from 'react';
import {
  BRAND_MID,
  DELTA_NEGATIVE,
  DELTA_NEGATIVE_BG,
  DELTA_POSITIVE,
  DELTA_POSITIVE_BG,
} from '../../theme/brandColors';

const metricCardBase =
  'rounded-[12px] border border-[#e8eaf2] bg-white p-4 shadow-[0_1px_0_rgba(28,31,40,0.02)]';

export default function StatCard({ title, value, change, icon: Icon, isPositive = true, timeRange, gradient }) {
  return (
    <div className={`${metricCardBase} ${gradient || ''}`}>
      <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#8a8fa8]">
        <span className="inline-flex items-center gap-1.5">
          {Icon && <Icon size={13} />}
          {title}
        </span>
        {timeRange && (
          <span
            className="rounded px-1.5 py-0.5 text-[10px] font-medium text-white"
            style={{ backgroundColor: BRAND_MID }}
          >
            {timeRange}
          </span>
        )}
      </div>
      <div className="text-[30px] font-bold leading-none tracking-[-0.7px] text-[#1a1d23]">
        {value}
        {change && (
          <span
            className={`ml-2 rounded-[5px] px-1.5 py-0.5 align-middle text-[11px] font-semibold ${
              isPositive ? 'dark:bg-green-500/20 dark:text-green-300' : 'dark:bg-red-500/20 dark:text-red-300'
            }`}
            style={
              isPositive
                ? { backgroundColor: DELTA_POSITIVE_BG, color: DELTA_POSITIVE }
                : { backgroundColor: DELTA_NEGATIVE_BG, color: DELTA_NEGATIVE }
            }
          >
            {change}
          </span>
        )}
      </div>
    </div>
  );
}
