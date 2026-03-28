import React from 'react';
import { BRAND_DARK, BRAND_MID, BRAND_TINT_3, BRAND_TINT_4 } from '../../theme/brandColors';

export default function DonutChart({
  size = 140,
  data = [
    { value: 42, color: 'url(#donut-brand-hero)', label: 'Direct' },
    { value: 31, color: BRAND_MID, label: 'Organic' },
    { value: 18, color: BRAND_TINT_4, label: 'Referral' },
    { value: 9, color: '#e8eaf2', label: 'Other' },
  ],
  showLabels = true,
}) {
  const center = size / 2;
  const radius = center - 20;
  const strokeWidth = 20;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  const legendSwatch = (index, segment) => {
    if (segment.color.includes('url')) {
      if (index === 0) return BRAND_DARK;
      if (index === 1) return BRAND_MID;
      if (index === 2) return BRAND_TINT_3;
    }
    return segment.color;
  };

  return (
    <div className="flex items-center gap-6">
      <div className="flex-shrink-0">
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="block">
          <defs>
            <linearGradient id="donut-brand-hero" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={BRAND_DARK} />
              <stop offset="100%" stopColor={BRAND_TINT_4} />
            </linearGradient>
          </defs>

          {data.map((segment, index) => {
            const dashArray = (segment.value / 100) * circumference;
            const dashOffset = -offset;
            offset += dashArray;

            return (
              <circle
                key={index}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${dashArray} ${circumference - dashArray}`}
                strokeDashoffset={dashOffset}
                transform={`rotate(-90, ${center}, ${center})`}
              />
            );
          })}

          <circle cx={center} cy={center} r={radius - strokeWidth / 2 - 8} fill="white" />
        </svg>
      </div>

      {showLabels && (
        <div className="flex-1 space-y-2">
          {data.map((segment, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[12px] text-[#8a8fa8]">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{
                    backgroundColor: legendSwatch(index, segment),
                  }}
                />
                {segment.label}
              </span>
              <span className="text-[13px] font-semibold text-[#1a1d23]">{segment.value}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
