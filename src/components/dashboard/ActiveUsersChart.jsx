import React from 'react';
import { Users } from 'lucide-react';
import { BRAND_DARK, BRAND_MID, BRAND_TINT_1, DELTA_POSITIVE } from '../../theme/brandColors';

export default function ActiveUsersChart() {
  const days = [
    { label: 'Sun', height: 20, isActive: false },
    { label: 'Mon', height: 45, isActive: false },
    { label: 'Tue', height: 90, isActive: true, value: '1,847' },
    { label: 'Wed', height: 60, isActive: false },
    { label: 'Thu', height: 50, isActive: false },
    { label: 'Fri', height: 35, isActive: false },
    { label: 'Sat', height: 40, isActive: false },
  ];

  return (
    <div className="flex h-full flex-col rounded-[12px] border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card p-4 shadow-[0_1px_0_rgba(28,31,40,0.02)]">
      <div className="mb-3 flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">
          <Users size={13} className="text-[#8a8fa8] dark:text-dark-muted" />
          Active Users
        </div>
        <select className="rounded-md border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-bg px-2.5 py-1 text-[11.5px] font-medium text-[#8a8fa8] dark:text-dark-muted outline-none">
          <option>Weekly</option>
        </select>
      </div>

      <div className="text-[32px] font-bold leading-none tracking-[-0.8px] text-[#1a1d23] dark:text-dark-text">8,432</div>
      <div className="mb-3 mt-1 text-[11px] text-[#8a8fa8] dark:text-dark-muted">
        <span className="font-semibold" style={{ color: DELTA_POSITIVE }}>
          +8.3%
        </span>{' '}
        vs last week
      </div>

      <div className="min-h-[120px] flex-1">
        <svg viewBox="0 0 300 130" className="block h-auto w-full max-w-full drop-shadow-sm" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="active-users-bar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={BRAND_MID} />
              <stop offset="100%" stopColor={BRAND_DARK} />
            </linearGradient>
          </defs>

          {days.map((day, i) => {
            const x = 15 + i * 38;
            const y = 115 - day.height;
            return (
              <g key={day.label}>
                <rect
                  x={x}
                  y={y}
                  width="28"
                  height={day.height}
                  rx="4"
                  fill={day.isActive ? 'url(#active-users-bar)' : `${BRAND_TINT_1}55`}
                />
                <text
                  x={x + 14}
                  y="125"
                  textAnchor="middle"
                  style={{ fill: day.isActive ? BRAND_DARK : undefined }}
                  className={!day.isActive ? 'fill-[#b0b5c9] dark:fill-dark-muted' : ''}
                  fontSize="9"
                  fontWeight={day.isActive ? '700' : '400'}
                >
                  {day.label}
                </text>
                {day.value && (
                  <text
                    x={x + 14}
                    y={y - 5}
                    textAnchor="middle"
                    className="fill-[#1a1d23] dark:fill-dark-text"
                    fontSize="9"
                    fontWeight="700"
                  >
                    {day.value}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
