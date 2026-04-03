import React from 'react';
import { BRAND_DARK, BRAND_MID, BRAND_TINT_3 } from '../../theme/brandColors';

const sources = [
  { label: 'Website', value: 374.82, stroke: 'url(#revenue-brand-grad)' },
  { label: 'Mobile App', value: 241.6, stroke: BRAND_MID },
  { label: 'Other', value: 213.42, color: '#e8eaf2' },
];

export default function RevenueDonutChart() {
  const total = sources.reduce((sum, s) => sum + s.value, 0);
  const circumference = 2 * Math.PI * 50;
  let offset = 0;

  return (
    <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px] sm:p-5" style={{ borderLeftColor: `${BRAND_DARK}33` }}>
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
        <div className="relative flex-shrink-0">
          <svg viewBox="0 0 140 140" width="160" height="160" className="block max-w-full">
            <defs>
              <linearGradient id="revenue-brand-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={BRAND_DARK} />
                <stop offset="100%" stopColor={BRAND_TINT_3} />
              </linearGradient>
            </defs>

            {sources.map((source, i) => {
              const percent = source.value / total;
              const dashArray = circumference * percent;
              const currentOffset = offset;
              offset -= dashArray;

              const stroke =
                i === 2 ? source.color : source.stroke;

              return (
                <circle
                  key={source.label}
                  cx="70"
                  cy="70"
                  r="50"
                  fill="none"
                  stroke={stroke}
                  strokeWidth="22"
                  strokeDasharray={`${dashArray} ${circumference - dashArray}`}
                  strokeDashoffset={currentOffset}
                  transform="rotate(-90,70,70)"
                  className="transition-all duration-500"
                />
              );
            })}
            <circle cx="70" cy="70" r="36" className="fill-white dark:fill-dark-card" />
          </svg>
        </div>

        <div className="flex-1 space-y-4">
          {sources.map((source) => (
            <div key={source.label} className="flex items-center gap-3">
              <span
                className="h-1 w-5 rounded-full"
                style={{
                  backgroundColor:
                    source.label === 'Website'
                      ? BRAND_DARK
                      : source.label === 'Mobile App'
                        ? BRAND_MID
                        : '#e8eaf2',
                }}
              />
              <div>
                <p className="text-[11px] text-[#8a8fa8] dark:text-dark-muted">{source.label}</p>
                <p className="text-[18px] font-bold text-[#1a1d23] dark:text-dark-text">
                  ${source.value.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 border-t border-[#e8eaf2] pt-5 dark:border-dark-border sm:mt-8 sm:pt-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Direct Sales</span>
            <span className="text-[13px] font-bold text-[#1a1d23] dark:text-dark-text">$542.40</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Affiliate</span>
            <span className="text-[13px] font-bold text-[#1a1d23] dark:text-dark-text">$128.20</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Subscriptions</span>
            <span className="text-[13px] font-bold text-[#1a1d23] dark:text-dark-text">$84.50</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Other</span>
            <span className="text-[13px] font-bold text-[#1a1d23] dark:text-dark-text">$52.12</span>
          </div>
        </div>
      </div>
    </div>
  );
}
