import React from 'react';
import { BarChart3 } from 'lucide-react';
import { BRAND_DARK, BRAND_TINT_2, BRAND_TINT_4 } from '../../theme/brandColors';

export default function UserActivityChart() {
  return (
    <div className="flex h-full flex-col rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px]" style={{ borderLeftColor: `${BRAND_DARK}33` }}>
      <div className="mb-3 flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">
          <BarChart3 size={13} className="text-[#8a8fa8] dark:text-dark-muted" />
          User Activity Overview
        </div>
        <select className="rounded-md border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-bg px-2.5 py-1 text-[11.5px] font-medium text-[#8a8fa8] dark:text-dark-muted outline-none">
          <option>Weekly</option>
          <option>Monthly</option>
        </select>
      </div>

      <div className="min-h-[180px] flex-1">
        <svg viewBox="0 0 500 200" className="block h-auto w-full max-w-full drop-shadow-sm" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="bar-brand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={BRAND_TINT_2} />
              <stop offset="100%" stopColor={BRAND_TINT_4} />
            </linearGradient>
          </defs>

          <line x1="40" y1="30" x2="480" y2="30" className="stroke-[#f0f2f5] dark:stroke-dark-border" strokeWidth="1" />
          <line x1="40" y1="70" x2="480" y2="70" className="stroke-[#f0f2f5] dark:stroke-dark-border" strokeWidth="1" />
          <line x1="40" y1="110" x2="480" y2="110" className="stroke-[#f0f2f5] dark:stroke-dark-border" strokeWidth="1" />
          <line x1="40" y1="150" x2="480" y2="150" className="stroke-[#f0f2f5] dark:stroke-dark-border" strokeWidth="1" />

          {[
            { label: 'Mon', x: 55, h1: 80, h2: 60 },
            { label: 'Tue', x: 120, h1: 110, h2: 90 },
            { label: 'Wed', x: 185, h1: 120, h2: 100 },
            { label: 'Thu', x: 250, h1: 95, h2: 75 },
            { label: 'Fri', x: 315, h1: 130, h2: 115 },
            { label: 'Sat', x: 380, h1: 70, h2: 50 },
            { label: 'Sun', x: 445, h1: 55, h2: 40 },
          ].map(({ label, x, h1, h2 }) => (
            <g key={label}>
              <rect x={x} y={170 - h1} width="18" height={h1} rx="4" fill="url(#bar-brand)" />
              <rect x={x + 21} y={170 - h2} width="18" height={h2} rx="4" fill="#1E293B" />
              <text x={x + 19} y="185" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="11">
                {label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-2 flex items-center justify-center gap-4 text-[11px] text-[#8a8fa8] dark:text-dark-muted">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: `linear-gradient(to bottom, ${BRAND_TINT_2}, ${BRAND_TINT_4})` }} />
          New Users
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: '#1E293B' }} />
          Sessions
        </span>
      </div>
    </div>
  );
}
