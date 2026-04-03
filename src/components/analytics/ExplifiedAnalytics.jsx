import React from 'react';
import { Users, UserPlus, LogIn, Eye, Globe, Activity, BarChart3, Sparkles } from 'lucide-react';
import {
  BRAND_DARK,
  BRAND_LIGHT,
  BRAND_MID,
  BRAND_TINT_4,
  DELTA_POSITIVE,
  DELTA_POSITIVE_BG,
  GRADIENT_BAR,
  GRADIENT_BAR_SOFT,
} from '../../theme/brandColors';

const metricCard = 'overflow-hidden border-l-[6px] rounded-[12px] border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card p-5 shrink-0 min-w-0 flex-1 shadow-sm';
const largeCard = 'rounded-[12px] border border-white/60 bg-white/40 p-5 shrink-0 min-w-0 flex-1 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px]';

export default function ExplifiedAnalytics() {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <Sparkles size={14} style={{ color: BRAND_MID }} />
        <h2 className="text-[12px] font-bold uppercase tracking-wide text-[#1a1d23] dark:text-dark-text">Explified Analytics</h2>
      </div>

      <div className="mb-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div className={metricCard} style={{ borderLeftColor: BRAND_DARK }}>
          <div className="mb-1 flex items-center gap-2">
            <UserPlus size={14} className="text-[#1a1d23] dark:text-dark-text" />
            <span className="text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">New Users</span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#e8eaf2] dark:border-dark-border text-[9px] text-[#b0b5c9] dark:text-dark-muted">i</span>
          </div>
          <div className="mb-3 text-[32px] font-bold leading-none tracking-[-1px] text-[#1a1d23] dark:text-dark-text sm:text-[36px]">0</div>
          <div className="mb-2 flex items-center gap-2 text-[11px]">
            <span
              className="rounded px-1.5 py-0.5 font-semibold dark:bg-green-500/20 dark:text-green-300"
              style={{ backgroundColor: DELTA_POSITIVE_BG, color: DELTA_POSITIVE }}
            >
              ↑ 2.9%
            </span>
            <span className="text-[#8a8fa8] dark:text-dark-muted">vs prev period</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e8eaf2] dark:bg-dark-border">
            <div className="h-full w-[70%] rounded-full" style={{ background: GRADIENT_BAR }} />
          </div>
        </div>

        <div className={metricCard} style={{ borderLeftColor: BRAND_DARK }}>
          <div className="mb-1 flex items-center gap-2">
            <LogIn size={14} className="text-[#1a1d23] dark:text-dark-text" />
            <span className="text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">Login Success</span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#e8eaf2] dark:border-dark-border text-[9px] text-[#b0b5c9] dark:text-dark-muted">i</span>
          </div>
          <div className="mb-3 text-[32px] font-bold leading-none tracking-[-1px] text-[#1a1d23] dark:text-dark-text sm:text-[36px]">0</div>
          <div className="mb-2 flex items-center gap-2 text-[11px]">
            <span
              className="rounded px-1.5 py-0.5 font-semibold dark:bg-green-500/20 dark:text-green-300"
              style={{ backgroundColor: DELTA_POSITIVE_BG, color: DELTA_POSITIVE }}
            >
              ↑ 12.5%
            </span>
            <span className="text-[#8a8fa8] dark:text-dark-muted">vs prev period</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e8eaf2] dark:bg-dark-border">
            <div className="h-full w-[85%] rounded-full" style={{ backgroundColor: BRAND_MID }} />
          </div>
        </div>
      </div>

      <div className="mb-3 grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_280px]">
        <div className={`${largeCard}`} style={{ borderLeftColor: `${BRAND_DARK}33` }}>
          <div className="mb-1 flex items-center gap-2">
            <BarChart3 size={14} className="text-[#8a8fa8] dark:text-dark-muted" />
            <span className="text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">Consolidated Performance</span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#e8eaf2] dark:border-dark-border text-[9px] text-[#b0b5c9] dark:text-dark-muted">i</span>
          </div>
          <p className="mb-3 text-[11px] text-[#8a8fa8] dark:text-dark-muted">Comparative view of growth metrics</p>

          <svg viewBox="0 0 600 180" width="100%" height="180" preserveAspectRatio="xMidYMid meet" className="block">
            <defs>
              <linearGradient id="line-brand" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={BRAND_DARK} stopOpacity="0.3" /><stop offset="100%" stopColor={BRAND_DARK} stopOpacity="0" /></linearGradient>
            </defs>

            <line x1="40" y1="30" x2="580" y2="30" className="stroke-[#f0f2f5] dark:stroke-dark-border" strokeWidth="1" />
            <line x1="40" y1="70" x2="580" y2="70" className="stroke-[#f0f2f5] dark:stroke-dark-border" strokeWidth="1" />
            <line x1="40" y1="110" x2="580" y2="110" className="stroke-[#f0f2f5] dark:stroke-dark-border" strokeWidth="1" />
            <line x1="40" y1="150" x2="580" y2="150" className="stroke-[#f0f2f5] dark:stroke-dark-border" strokeWidth="1" />

            <path d="M 60,120 L 140,100 L 220,110 L 300,80 L 380,90 L 460,60 L 540,70" stroke={BRAND_DARK} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 60,120 L 140,100 L 220,110 L 300,80 L 380,90 L 460,60 L 540,70 L 540,150 L 60,150 Z" fill="url(#line-brand)" />

            <path d="M 60,100 L 140,90 L 220,95 L 300,70 L 380,75 L 460,50 L 540,55" stroke={BRAND_MID} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

            <path d="M 60,130 L 140,120 L 220,125 L 300,100 L 380,110 L 460,85 L 540,90" stroke={BRAND_LIGHT} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

            <text x="60" y="168" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">Mon</text>
            <text x="140" y="168" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">Tue</text>
            <text x="220" y="168" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">Wed</text>
            <text x="300" y="168" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">Thu</text>
            <text x="380" y="168" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">Fri</text>
            <text x="460" y="168" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">Sat</text>
            <text x="540" y="168" textAnchor="middle" className="fill-[#8a8fa8] dark:fill-dark-muted" fontSize="10">Sun</text>
          </svg>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px] text-[#8a8fa8] dark:text-dark-muted sm:gap-4">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: BRAND_DARK }} />Conversions</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: BRAND_MID }} />New Users</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: BRAND_LIGHT }} />Page Views</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#8a8fa8]" />Reach</span>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-[#e8eaf2] pt-4 dark:border-dark-border sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] font-medium text-[#8a8fa8] dark:text-dark-muted uppercase">Avg. Conversion</span>
              <span className="text-[15px] font-bold text-[#1a1d23] dark:text-dark-text">3.8%</span>
            </div>
            <div className="flex flex-col sm:items-end">
              <span className="text-[10px] font-medium text-[#8a8fa8] dark:text-dark-muted uppercase">Peak Growth</span>
              <span className="text-[15px] font-bold text-[#1a1d23] dark:text-dark-text">Thu, 12:00</span>
            </div>
          </div>
        </div>

        <div className={`${largeCard} flex flex-col`} style={{ borderLeftColor: `${BRAND_DARK}33` }}>
          <div className="mb-1 flex items-center gap-2">
            <Users size={14} className="text-[#8a8fa8] dark:text-dark-muted" />
            <span className="text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">Active Users</span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#e8eaf2] dark:border-dark-border text-[9px] text-[#b0b5c9] dark:text-dark-muted">i</span>
          </div>
          <div className="mt-3 text-[40px] font-bold leading-none tracking-[-1px] text-[#1a1d23] dark:text-dark-text sm:text-[48px]">0</div>
          <div className="mt-auto pt-4">
            <div className="mb-2 flex items-center gap-2 text-[11px]">
              <span
                className="rounded px-1.5 py-0.5 font-semibold dark:bg-green-500/20 dark:text-green-300"
                style={{ backgroundColor: DELTA_POSITIVE_BG, color: DELTA_POSITIVE }}
              >
                ↑ 4.1%
              </span>
              <span className="text-[#8a8fa8] dark:text-dark-muted">vs prev period</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e8eaf2] dark:bg-dark-border">
              <div className="h-full w-[60%] rounded-full" style={{ background: GRADIENT_BAR_SOFT }} />
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#8a8fa8] dark:text-dark-muted">New Users</span>
                <span className="font-semibold text-[#1a1d23] dark:text-dark-text">45%</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#8a8fa8] dark:text-dark-muted">Returning</span>
                <span className="font-semibold text-[#1a1d23] dark:text-dark-text">55%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <div className={metricCard} style={{ borderLeftColor: BRAND_DARK }}>
          <div className="mb-1 flex items-center gap-2">
            <Eye size={14} className="text-[#1a1d23] dark:text-dark-text" />
            <span className="text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">Page Views</span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#e8eaf2] dark:border-dark-border text-[9px] text-[#b0b5c9] dark:text-dark-muted">i</span>
          </div>
          <div className="mb-3 text-[32px] font-bold leading-none tracking-[-1px] text-[#1a1d23] dark:text-dark-text sm:text-[36px]">0</div>
          <div className="mb-2 flex items-center gap-2 text-[11px]">
            <span
              className="rounded px-1.5 py-0.5 font-semibold dark:bg-green-500/20 dark:text-green-300"
              style={{ backgroundColor: DELTA_POSITIVE_BG, color: DELTA_POSITIVE }}
            >
              ↑ 8.2%
            </span>
            <span className="text-[#8a8fa8] dark:text-dark-muted">vs prev period</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e8eaf2] dark:bg-dark-border">
            <div className="h-full w-[55%] rounded-full" style={{ backgroundColor: BRAND_TINT_4 }} />
          </div>
        </div>

        <div className={metricCard} style={{ borderLeftColor: BRAND_DARK }}>
          <div className="mb-1 flex items-center gap-2">
            <Globe size={14} className="text-[#1a1d23] dark:text-dark-text" />
            <span className="text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">Total Reach</span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#e8eaf2] dark:border-dark-border text-[9px] text-[#b0b5c9] dark:text-dark-muted">i</span>
          </div>
          <div className="mb-3 text-[32px] font-bold leading-none tracking-[-1px] text-[#1a1d23] dark:text-dark-text sm:text-[36px]">0</div>
          <div className="mb-2 flex items-center gap-2 text-[11px]">
            <span
              className="rounded px-1.5 py-0.5 font-semibold dark:bg-green-500/20 dark:text-green-300"
              style={{ backgroundColor: DELTA_POSITIVE_BG, color: DELTA_POSITIVE }}
            >
              ↑ 5.4%
            </span>
            <span className="text-[#8a8fa8] dark:text-dark-muted">vs prev period</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e8eaf2] dark:bg-dark-border">
            <div className="h-full w-[45%] rounded-full" style={{ background: GRADIENT_BAR }} />
          </div>
        </div>

        <div className={metricCard} style={{ borderLeftColor: BRAND_DARK }}>
          <div className="mb-1 flex items-center gap-2">
            <Activity size={14} className="text-[#1a1d23] dark:text-dark-text" />
            <span className="text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">Sessions</span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#e8eaf2] dark:border-dark-border text-[9px] text-[#b0b5c9] dark:text-dark-muted">i</span>
          </div>
          <div className="mb-3 text-[32px] font-bold leading-none tracking-[-1px] text-[#1a1d23] dark:text-dark-text sm:text-[36px]">0</div>
          <div className="mb-2 flex items-center gap-2 text-[11px]">
            <span
              className="rounded px-1.5 py-0.5 font-semibold dark:bg-green-500/20 dark:text-green-300"
              style={{ backgroundColor: DELTA_POSITIVE_BG, color: DELTA_POSITIVE }}
            >
              ↑ 3.8%
            </span>
            <span className="text-[#8a8fa8] dark:text-dark-muted">vs prev period</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e8eaf2] dark:bg-dark-border">
            <div className="h-full w-[40%] rounded-full" style={{ backgroundColor: BRAND_LIGHT }} />
          </div>
        </div>
      </div>
    </div>
  );
}
