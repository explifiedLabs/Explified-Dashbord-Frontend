import React from 'react';
import { Activity } from 'lucide-react';
import { BRAND_DARK, BRAND_MID, BRAND_TINT_3, DELTA_NEGATIVE, GRADIENT_BAR_SOFT } from '../../theme/brandColors';

const sessionMetrics = [
  { label: 'Average Duration', value: '4m 32s', percent: 72, variant: 'solid', color: BRAND_DARK },
  { label: 'Pages per Session', value: '3.8', percent: 65, variant: 'gradient', gradient: GRADIENT_BAR_SOFT },
  { label: 'Bounce Rate', value: '24.5%', percent: 24, variant: 'solid', color: DELTA_NEGATIVE },
  { label: 'Returning Users', value: '58%', percent: 58, variant: 'solid', color: BRAND_TINT_3 },
];

export default function SessionBreakdown() {
  return (
    <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px]" style={{ borderLeftColor: `${BRAND_DARK}33` }}>
      <div className="mb-4 flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">
          <Activity size={13} className="text-[#8a8fa8] dark:text-dark-muted" />
          Session Breakdown
        </div>
        <button type="button" className="text-[11.5px] font-semibold" style={{ color: BRAND_MID }}>
          See All
        </button>
      </div>

      <div className="space-y-4">
        {sessionMetrics.map((metric) => (
          <div key={metric.label}>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[12px] font-medium text-[#1a1d23] dark:text-dark-text">{metric.label}</span>
              <span className="text-[12px] font-semibold text-[#1a1d23] dark:text-dark-text">{metric.value}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#f1f3f8] dark:bg-dark-border">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${metric.percent}%`,
                  background: metric.variant === 'gradient' ? metric.gradient : metric.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
