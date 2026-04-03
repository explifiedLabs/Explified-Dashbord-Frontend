import React, { useState } from 'react';
import { SlidersHorizontal, Download, Sparkles } from 'lucide-react';
import { BRAND_DARK, BRAND_TINT_3, GRADIENT_HERO } from '../theme/brandColors';
import ProductAnalytics from '../components/analytics/ProductAnalytics';
import ExplifiedAnalytics from '../components/analytics/ExplifiedAnalytics';
import GeographicStackedChart from '../components/dashboard/GeographicStackedChart';
import SessionBreakdown from '../components/dashboard/SessionBreakdown';
import TrafficSourcesChart from '../components/dashboard/TrafficSourcesChart';

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('7 D');

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-sm" style={{ backgroundColor: '#1E293B' }}>
            <Sparkles size={20} />
          </div>
          <div>
            <h1 className="text-[18px] font-bold text-[#1a1d23] dark:text-dark-text">Explified Analytics</h1>
            <p className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Product Performance</p>
          </div>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
          <div className="flex flex-wrap rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 p-0.5 backdrop-blur-md dark:bg-dark-card">
            <button
              onClick={() => setTimeRange('7 D')}
              className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${
                timeRange === '7 D' ? 'text-white bg-[#1E293B]' : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
              }`}
            >
              7 D
            </button>
            <button
              onClick={() => setTimeRange('15 D')}
              className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${
                timeRange === '15 D' ? 'text-white bg-[#1E293B]' : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
              }`}
            >
              15 D
            </button>
            <button
              onClick={() => setTimeRange('30 D')}
              className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${
                timeRange === '30 D' ? 'text-white bg-[#1E293B]' : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
              }`}
            >
              30 D
            </button>
          </div>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition">
            <SlidersHorizontal size={13} />Filter
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition">
            <Download size={13} />Export
          </button>
        </div>
      </div>

      <ProductAnalytics />
      <ExplifiedAnalytics />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <GeographicStackedChart />
        <TrafficSourcesChart />
      </div>
      <div className="grid grid-cols-1">
        <SessionBreakdown />
      </div>
    </div>
  );
}
