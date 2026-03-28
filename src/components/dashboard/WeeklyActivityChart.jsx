import React from 'react';
import { TrendingUp } from 'lucide-react';
import { BRAND_DARK, BRAND_TINT_1, DELTA_POSITIVE, DELTA_POSITIVE_BG } from '../../theme/brandColors';

const days = [
  { label: 'Sun', value: 1245 },
  { label: 'Mon', value: 2156 },
  { label: 'Tue', value: 3874, isHighlight: true },
  { label: 'Wed', value: 2890 },
  { label: 'Thu', value: 2340 },
  { label: 'Fri', value: 1890 },
  { label: 'Sat', value: 2100 },
];

export default function WeeklyActivityChart({ title = 'Weekly Visitors', increase = 749, percentChange = 8.3 }) {
  const maxValue = Math.max(...days.map((d) => d.value));

  return (
    <div className="rounded-[12px] border border-white/60 bg-white/40 p-5 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px]" style={{ borderLeftColor: `${BRAND_DARK}33` }}>
      <h3 className="mb-3 text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">{title}</h3>
      <div className="mb-4 flex items-center gap-3">
        <span
          className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold dark:bg-green-500/20 dark:text-green-300"
          style={{ backgroundColor: DELTA_POSITIVE_BG, color: DELTA_POSITIVE }}
        >
          {percentChange}% <TrendingUp size={12} />
        </span>
        <span className="text-[12px] text-[#8a8fa8] dark:text-dark-muted">+ {increase.toLocaleString()} increased</span>
      </div>

      <div className="flex h-[140px] items-end justify-between gap-2">
        {days.map((day) => {
          const heightPercent = (day.value / maxValue) * 100;
          return (
            <div key={day.label} className="flex flex-1 flex-col items-center gap-2">
              {day.isHighlight && (
                <span className="text-[12px] font-bold text-[#1a1d23] dark:text-dark-text">
                  {day.value.toLocaleString()}
                </span>
              )}
              <div
                className="w-full max-w-[36px] rounded-lg transition-all duration-300"
                style={{
                  height: `${heightPercent}%`,
                  minHeight: '20px',
                  backgroundColor: day.isHighlight ? '#1E293B' : `${BRAND_TINT_1}55`,
                }}
              />
              <span
                className={`text-[10px] font-medium ${
                  day.isHighlight ? 'font-bold' : 'text-[#b0b5c9] dark:text-dark-muted'
                }`}
                style={day.isHighlight ? { color: DELTA_POSITIVE } : {}}
              >
                {day.label}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-8 border-t border-[#e8eaf2] pt-6 dark:border-dark-border">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-[#f8f9fc] p-3 dark:bg-dark-bg">
            <p className="text-[10px] font-medium text-[#8a8fa8] dark:text-dark-muted uppercase tracking-wider">Avg. Visitors</p>
            <p className="text-[16px] font-bold text-[#1a1d23] dark:text-dark-text">2,385</p>
          </div>
          <div className="rounded-lg bg-[#f8f9fc] p-3 dark:bg-dark-bg">
            <p className="text-[10px] font-medium text-[#8a8fa8] dark:text-dark-muted uppercase tracking-wider">Peak Hour</p>
            <p className="text-[16px] font-bold text-[#1a1d23] dark:text-dark-text">2:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
}
