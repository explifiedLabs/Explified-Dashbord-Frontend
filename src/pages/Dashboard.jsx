import React, { useState } from 'react';
import { SlidersHorizontal, Download } from 'lucide-react';

import {
  MetricStatCard,
  UserActivityChart,
  ActiveUsersChart,
  TrafficSourcesChart,
  SessionBreakdown,
  RevenueDonutChart,
  GeographicStackedChart,
  WeeklyActivityChart,
  IntegrationsList,
} from '../components/dashboard';
import { BRAND_DARK, BRAND_TINT_3 } from '../theme/brandColors';
import { metrics } from '../utils/dashboardData';

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState('7 D');

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 sm:p-5">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Explified" className="h-10 w-10 shrink-0 rounded-xl object-contain shadow-sm" />
          <div>
            <h1 className="text-[18px] font-bold text-[#1a1d23] dark:text-dark-text">Dashboard</h1>
            <p className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">
              Explified Analytics — main overview
            </p>
          </div>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
          <div className="flex flex-wrap rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 p-0.5 backdrop-blur-md dark:bg-dark-card">
            <button
              onClick={() => setTimeRange('7 D')}
              className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${timeRange === '7 D' ? 'text-white bg-[#1E293B]' : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
                }`}
            >
              7 D
            </button>
            <button
              onClick={() => setTimeRange('15 D')}
              className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${timeRange === '15 D' ? 'text-white bg-[#1E293B]' : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
                }`}
            >
              15 D
            </button>
            <button
              onClick={() => setTimeRange('30 D')}
              className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${timeRange === '30 D' ? 'text-white bg-[#1E293B]' : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
                }`}
            >
              30 D
            </button>
          </div>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 px-3 py-1.5 text-xs font-medium text-[#616a82] transition hover:bg-white dark:border-dark-border dark:bg-dark-card dark:text-dark-muted dark:hover:bg-dark-border backdrop-blur-md">
            <SlidersHorizontal size={13} />Filter
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 px-3 py-1.5 text-xs font-medium text-[#616a82] transition hover:bg-white dark:bg-dark-card dark:text-dark-muted dark:hover:bg-dark-border backdrop-blur-md">
            <Download size={13} />Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {metrics.map((metric) => (
          <MetricStatCard
            key={metric.label}
            icon={metric.icon}
            label={metric.label}
            value={metric.value}
            change={metric.change}
            timeRange={timeRange}
            isNegative={metric.isNegative}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1fr_340px]">
        <UserActivityChart />
        <WeeklyActivityChart title="Weekly Visitors" increase={749} percentChange={8.3} />
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <GeographicStackedChart />
        <RevenueDonutChart />
      </div>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
        <TrafficSourcesChart />
        <SessionBreakdown />
      </div>

      <div>
        <IntegrationsList />
      </div>
    </div>
  );
}
