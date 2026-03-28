import React, { useState } from 'react';
import { SlidersHorizontal, Download } from 'lucide-react';
import CompanyLogo from '../components/CompanyLogo';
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
  const [timeRange, setTimeRange] = useState('7D');

  return (
    <div className="space-y-5">
      <div
        className="rounded-xl border border-white/40 bg-white/60 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] backdrop-blur-md dark:border-white/10 dark:bg-dark-card/60 sm:p-5"
        style={{ boxShadow: '0 0 0 1px rgba(112, 174, 185, 0.12) inset' }}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <CompanyLogo />
            <div>
              <h1 className="text-[18px] font-bold text-[#1a1d23] dark:text-dark-text">Dashboard</h1>
              <p className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">
                Explified Analytics — main overview (company teal theme)
              </p>
            </div>
          </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card p-0.5">
            <button
              onClick={() => setTimeRange('7D')}
              className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${
                timeRange === '7D' ? 'text-white' : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
              }`}
              style={timeRange === '7D' ? { backgroundColor: BRAND_DARK } : {}}
            >
              7D
            </button>
            <button
              onClick={() => setTimeRange('30D')}
              className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${
                timeRange === '30D' ? 'text-white' : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
              }`}
              style={timeRange === '30D' ? { backgroundColor: BRAND_TINT_3 } : {}}
            >
              30D
            </button>
          </div>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border transition">
            <SlidersHorizontal size={13} />Filter
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border transition">
            <Download size={13} />Export
          </button>
        </div>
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
