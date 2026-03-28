import React from 'react';
import { TrendingUp } from 'lucide-react';
import { YT_RED, YT_RED_DARK, YT_RED_DEEP, YT_RED_BORDER } from '../../theme/sectionThemes';

const metricCard =
  'rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(255,100,100,0.04)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px]';

export default function ViewsTrendChart() {
  return (
    <div className={`${metricCard} flex flex-col`} style={{ borderLeftColor: `${YT_RED}33` }}>
      <div className="mb-3 flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">
          <TrendingUp size={13} style={{ color: YT_RED }} />
          Views Trend
        </div>
        <select
          className="rounded-md border px-2.5 py-1 text-[11.5px] font-medium outline-none dark:bg-dark-bg"
          style={{ borderColor: YT_RED_BORDER, color: YT_RED_DARK }}
        >
          <option>Weekly</option>
          <option>Monthly</option>
        </select>
      </div>

      <div className="flex-1">
        <svg viewBox="0 0 320 220" width="100%" height="220" preserveAspectRatio="xMidYMid meet" className="block">
          <defs>
            <linearGradient id="yt-area-red" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={YT_RED} stopOpacity="0.45" />
              <stop offset="100%" stopColor={YT_RED_DEEP} stopOpacity="0" />
            </linearGradient>
          </defs>

          <line x1="40" y1="30" x2="300" y2="30" className="stroke-[#f0f2f5] dark:stroke-dark-border" strokeWidth="1" />
          <line x1="40" y1="70" x2="300" y2="70" className="stroke-[#f0f2f5] dark:stroke-dark-border" strokeWidth="1" />
          <line x1="40" y1="110" x2="300" y2="110" className="stroke-[#f0f2f5] dark:stroke-dark-border" strokeWidth="1" />
          <line x1="40" y1="150" x2="300" y2="150" className="stroke-[#f0f2f5] dark:stroke-dark-border" strokeWidth="1" />

          <path
            d="M 60,140 L 100,110 L 140,125 L 180,80 L 220,95 L 260,60 L 260,180 L 60,180 Z"
            fill="url(#yt-area-red)"
          />

          <path
            d="M 60,140 L 100,110 L 140,125 L 180,80 L 220,95 L 260,60"
            stroke={YT_RED}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle cx="60" cy="140" r="4" fill={YT_RED_DARK} />
          <circle cx="100" cy="110" r="4" fill={YT_RED_DARK} />
          <circle cx="140" cy="125" r="4" fill={YT_RED} />
          <circle cx="180" cy="80" r="4" fill={YT_RED} />
          <circle cx="220" cy="95" r="4" fill={YT_RED} />
          <circle cx="260" cy="60" r="4" fill={YT_RED_DEEP} />

          <text x="60" y="198" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">
            Mon
          </text>
          <text x="100" y="198" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">
            Tue
          </text>
          <text x="140" y="198" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">
            Wed
          </text>
          <text x="180" y="198" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">
            Thu
          </text>
          <text x="220" y="198" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">
            Fri
          </text>
          <text x="260" y="198" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">
            Sat
          </text>
        </svg>
      </div>
    </div>
  );
}
