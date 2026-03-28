import React from 'react';
import { DELTA_NEGATIVE, DELTA_NEGATIVE_BG, DELTA_POSITIVE, DELTA_POSITIVE_BG, GRADIENT_BAR_SOFT } from '../../theme/brandColors';

const metricCardBase =
  'rounded-[12px] border border-[#e8eaf2] bg-white p-5 shadow-[0_1px_0_rgba(28,31,40,0.02)]';

export default function MetricCard({
  title,
  value,
  change,
  changeText = 'vs prev period',
  icon: Icon,
  isPositive = true,
  showProgressBar = false,
  progressWidth = '50%',
  progressGradient = GRADIENT_BAR_SOFT,
}) {
  return (
    <div className={metricCardBase}>
      <div className="mb-1 flex items-center gap-2">
        {Icon && <Icon size={14} className="text-[#8a8fa8]" />}
        <span className="text-[13px] font-semibold text-[#1a1d23]">{title}</span>
        <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#e8eaf2] text-[9px] text-[#b0b5c9]">
          i
        </span>
      </div>
      <div className="mb-3 text-[36px] font-bold leading-none tracking-[-1px] text-[#1a1d23]">
        {value}
      </div>
      {change && (
        <div className="mb-2 flex items-center gap-2 text-[11px]">
          <span
            className={`rounded px-1.5 py-0.5 font-semibold ${
              isPositive ? 'dark:bg-green-500/20 dark:text-green-300' : 'dark:bg-red-500/20 dark:text-red-300'
            }`}
            style={
              isPositive
                ? { backgroundColor: DELTA_POSITIVE_BG, color: DELTA_POSITIVE }
                : { backgroundColor: DELTA_NEGATIVE_BG, color: DELTA_NEGATIVE }
            }
          >
            {isPositive ? '↑' : '↓'} {change}
          </span>
          <span className="text-[#8a8fa8]">{changeText}</span>
        </div>
      )}
      {showProgressBar && (
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e8eaf2]">
          <div className="h-full rounded-full" style={{ width: progressWidth, background: progressGradient }} />
        </div>
      )}
    </div>
  );
}
