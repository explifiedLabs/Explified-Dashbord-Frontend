import React from 'react';
import { Users, TrendingUp, Sparkles } from 'lucide-react';
import { BRAND_DARK, BRAND_TINT_1, BRAND_TINT_4 } from '../../theme/brandColors';

const metricCard = 'overflow-hidden border-l-[6px] rounded-[12px] border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card p-5 shadow-sm';

export default function ProductAnalytics() {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <Sparkles size={14} style={{ color: BRAND_DARK }} />
        <h2 className="text-[12px] font-bold uppercase tracking-wide text-[#1a1d23] dark:text-dark-text">Product Analytics</h2>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div className={`${metricCard}`} style={{ borderLeftColor: BRAND_DARK }}>
          <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-[#1a1d23] dark:text-dark-text">
            <Users size={14} className="text-[#1a1d23] dark:text-dark-text" />
            Total Active Users
          </div>
          <div className="text-[34px] font-bold leading-none tracking-[-1px] text-[#1a1d23] dark:text-dark-text sm:text-[40px]">0</div>
        </div>

        <div
          className={`${metricCard}`}
          style={{ borderLeftColor: BRAND_DARK }}
        >
          <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-[#1a1d23] dark:text-dark-text">
            <TrendingUp size={14} className="text-[#1a1d23] dark:text-dark-text" />
            Growth (Installs/New)
          </div>
          <div className="text-[34px] font-bold leading-none tracking-[-1px] text-[#1a1d23] dark:text-dark-text sm:text-[40px]">0</div>
        </div>
      </div>
    </div>
  );
}
