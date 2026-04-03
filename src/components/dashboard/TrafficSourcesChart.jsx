import React from 'react';
import { Globe } from 'lucide-react';
import { BRAND_DARK, BRAND_MID, BRAND_TINT_2, BRAND_TINT_4 } from '../../theme/brandColors';

const trafficSources = [
  { label: 'Direct', color: BRAND_DARK, percent: 42 },
  { label: 'Organic', color: BRAND_TINT_2, percent: 31 },
  { label: 'Referral', color: BRAND_TINT_4, percent: 18 },
  { label: 'Other', color: '#e8eaf2', darkColor: '#2d3142', percent: 9 },
];

export default function TrafficSourcesChart() {
  return (
    <div className="flex flex-col rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px] sm:p-5" style={{ borderLeftColor: `${BRAND_DARK}33` }}>
      <div className="mb-3 flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">
          <Globe size={13} className="text-[#8a8fa8] dark:text-dark-muted" />
          Traffic Sources
        </div>
        <select className="rounded-md border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-bg px-2.5 py-1 text-[11.5px] font-medium text-[#8a8fa8] dark:text-dark-muted outline-none">
          <option>Monthly</option>
        </select>
      </div>

      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex-shrink-0">
          <svg viewBox="0 0 140 140" width="140" height="140" className="block max-w-full">
            <defs>
              <linearGradient id="donut-traffic-hero" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={BRAND_DARK} />
                <stop offset="100%" stopColor={BRAND_TINT_4} />
              </linearGradient>
            </defs>
            <circle
              cx="70"
              cy="70"
              r="50"
              fill="none"
              stroke="url(#donut-traffic-hero)"
              strokeWidth="20"
              strokeDasharray="125 189"
              strokeDashoffset="0"
              transform="rotate(-90,70,70)"
            />
            <circle
              cx="70"
              cy="70"
              r="50"
              fill="none"
              stroke={BRAND_TINT_2}
              strokeWidth="20"
              strokeDasharray="95 219"
              strokeDashoffset="-125"
              transform="rotate(-90,70,70)"
            />
            <circle
              cx="70"
              cy="70"
              r="50"
              fill="none"
              stroke={BRAND_MID}
              strokeWidth="20"
              strokeDasharray="60 254"
              strokeDashoffset="-220"
              transform="rotate(-90,70,70)"
            />
            <circle
              cx="70"
              cy="70"
              r="50"
              fill="none"
              className="stroke-[#e8eaf2] dark:stroke-dark-border"
              strokeWidth="20"
              strokeDasharray="34 280"
              strokeDashoffset="-280"
              transform="rotate(-90,70,70)"
            />
            <circle cx="70" cy="70" r="32" className="fill-white dark:fill-dark-card" />
          </svg>
        </div>

        <div className="flex-1 space-y-2">
          {trafficSources.map((source) => (
            <div key={source.label} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[12px] text-[#8a8fa8] dark:text-dark-muted">
                <span
                  className={`h-2.5 w-2.5 rounded-sm ${source.label === 'Other' ? 'bg-[#e8eaf2] dark:bg-dark-border' : ''}`}
                  style={source.label !== 'Other' ? { backgroundColor: source.color } : undefined}
                />
                {source.label}
              </span>
              <span className="text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">{source.percent}%</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 border-t border-[#e8eaf2] pt-6 dark:border-dark-border">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-bold text-[#1a1d23] dark:text-dark-text uppercase tracking-wider">Device Breakdown</span>
          <span className="text-[10px] text-[#8a8fa8] dark:text-dark-muted">Across all channels</span>
        </div>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px]">
              <span className="text-[#616a82] dark:text-dark-muted font-medium">Desktop</span>
              <span className="text-[#1a1d23] dark:text-dark-text font-bold">58%</span>
            </div>
            <div className="h-1.5 w-full bg-[#f1f3f9] dark:bg-dark-bg rounded-full overflow-hidden">
              <div className="h-full bg-[#1E293B] dark:bg-dark-border rounded-full" style={{ width: '58%' }} />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px]">
              <span className="text-[#616a82] dark:text-dark-muted font-medium">Mobile</span>
              <span className="text-[#1a1d23] dark:text-dark-text font-bold">34%</span>
            </div>
            <div className="h-1.5 w-full bg-[#f1f3f9] dark:bg-dark-bg rounded-full overflow-hidden">
              <div className="h-full bg-[#57B1CD] rounded-full" style={{ width: '34%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
