import React, { useEffect, useMemo, useState } from 'react'
import { Activity, Download, Eye, Globe, LogIn, SlidersHorizontal, Sparkles, UserPlus, Users } from 'lucide-react'
import { MetricStatCard } from '../components/dashboard'
import {
  getTrackingChart,
  getTrackingCumulative,
  getTrackingInsights,
  getTrackingRealtime,
} from '../services/api/trackingAnalyticsApi'

const timeOptions = ['7 D', '15 D', '30 D']
const fixedDomain = 'explified.com'

const toApiPeriod = (value) => {
  if (value === '15 D') return '15d'
  if (value === '30 D') return '30d'
  return '7d'
}

const formatNumber = (value) => {
  const number = Number(value || 0)
  return number.toLocaleString('en-IN')
}

const formatChange = (value) => {
  const number = Number(value || 0)
  const prefix = number > 0 ? '↑' : number < 0 ? '↓' : '→'
  return `${prefix} ${Math.abs(number).toFixed(2)}%`
}

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('7 D')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cumulative, setCumulative] = useState(null)
  const [chart, setChart] = useState(null)
  const [insights, setInsights] = useState({ topPages: [], devices: {}, browsers: {}, countries: {}, referrerSources: [] })
  const [realtime, setRealtime] = useState(null)

  useEffect(() => {
    let ignore = false
    const loadData = async () => {
      setLoading(true)
      setError('')
      try {
        const period = toApiPeriod(timeRange)
        const [cumulativeData, chartData, insightsData, realtimeData] = await Promise.all([
          getTrackingCumulative({ period, domain: fixedDomain }),
          getTrackingChart({ period, domain: fixedDomain }),
          getTrackingInsights({ period, domain: fixedDomain }),
          getTrackingRealtime({ domain: fixedDomain }),
        ])
        if (ignore) return
        setCumulative(cumulativeData)
        setChart(chartData)
        setInsights(insightsData || { topPages: [], devices: {}, browsers: {}, countries: {}, referrerSources: [] })
        setRealtime(realtimeData || null)
      } catch (err) {
        if (ignore) return
        setError(err?.message || 'Failed to load explified analytics')
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }
    loadData()
    return () => {
      ignore = true
    }
  }, [timeRange])

  const metricCards = useMemo(() => {
    const data = cumulative || {}
    return [
      { key: 'newUsers', label: 'New Users', icon: UserPlus, value: data?.newUsers?.value || 0, change: data?.newUsers?.change || 0 },
      { key: 'loginSuccess', label: 'Login Success', icon: LogIn, value: data?.loginSuccess?.value || 0, change: data?.loginSuccess?.change || 0 },
      { key: 'activeUsers', label: 'Active Users', icon: Users, value: data?.activeUsers?.value || 0, change: data?.activeUsers?.change || 0 },
      { key: 'pageViews', label: 'Page Views', icon: Eye, value: data?.pageViews?.value || 0, change: data?.pageViews?.change || 0 },
      { key: 'totalReach', label: 'Total Reach', icon: Globe, value: data?.totalReach?.value || 0, change: data?.totalReach?.change || 0 },
      { key: 'sessions', label: 'Sessions', icon: Activity, value: data?.sessions?.value || 0, change: data?.sessions?.change || 0 },
    ]
  }, [cumulative])

  const chartRows = useMemo(() => {
    const dates = chart?.dates || []
    const pageViews = chart?.pageViews || []
    const activeUsers = chart?.activeUsers || []
    return dates.map((date, index) => ({
      date,
      pageViews: pageViews[index] || 0,
      activeUsers: activeUsers[index] || 0,
    }))
  }, [chart])

  const maxPageViews = useMemo(() => {
    return Math.max(1, ...chartRows.map((item) => item.pageViews))
  }, [chartRows])

  const topCountries = useMemo(() => {
    return Object.entries(insights?.countries || {})
      .map(([country, count]) => ({ country, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6)
  }, [insights])

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-sm" style={{ backgroundColor: '#1E293B' }}>
            <Sparkles size={20} />
          </div>
          <div>
            <h1 className="text-[18px] font-bold text-[#1a1d23] dark:text-dark-text">Explified Analytics</h1>
            <p className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Domain: {fixedDomain}</p>
          </div>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
          <div className="flex flex-wrap rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 p-0.5 backdrop-blur-md dark:bg-dark-card">
            {timeOptions.map((option) => (
              <button
                key={option}
                onClick={() => setTimeRange(option)}
                className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${
                  timeRange === option
                    ? 'text-white bg-[#1E293B]'
                    : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition">
            <SlidersHorizontal size={13} />
            Filter
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition">
            <Download size={13} />
            Export
          </button>
        </div>
      </div>

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-300">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {metricCards.map((metric) => (
          <MetricStatCard
            key={metric.key}
            icon={metric.icon}
            label={metric.label}
            value={formatNumber(metric.value)}
            change={formatChange(metric.change)}
            timeRange={timeRange}
            isNegative={Number(metric.change || 0) < 0}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8a8fa8] dark:text-dark-muted">Realtime Active Users</p>
          <p className="mt-2 text-3xl font-bold text-[#1a1d23] dark:text-dark-text">{formatNumber(realtime?.activeUsers || 0)}</p>
        </div>
        <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8a8fa8] dark:text-dark-muted">Realtime Page Views</p>
          <p className="mt-2 text-3xl font-bold text-[#1a1d23] dark:text-dark-text">{formatNumber(realtime?.pageViewsLastMinutes || 0)}</p>
        </div>
        <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8a8fa8] dark:text-dark-muted">Realtime Sessions</p>
          <p className="mt-2 text-3xl font-bold text-[#1a1d23] dark:text-dark-text">{formatNumber(realtime?.sessionsLastMinutes || 0)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
        <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60">
          <h2 className="text-sm font-semibold text-[#1a1d23] dark:text-dark-text">Page Views Trend</h2>
          <div className="mt-4 space-y-2">
            {loading ? <p className="text-xs text-[#8a8fa8] dark:text-dark-muted">Loading...</p> : null}
            {!loading && chartRows.length === 0 ? <p className="text-xs text-[#8a8fa8] dark:text-dark-muted">No chart data available.</p> : null}
            {chartRows.map((row) => (
              <div key={row.date} className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#616a82] dark:text-dark-muted">{row.date}</span>
                  <span className="font-semibold text-[#1a1d23] dark:text-dark-text">
                    {formatNumber(row.pageViews)} views | {formatNumber(row.activeUsers)} active users
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#e8eaf2] dark:bg-dark-border">
                  <div
                    className="h-2 rounded-full bg-[#1E293B]"
                    style={{ width: `${Math.max(4, Math.round((row.pageViews / maxPageViews) * 100))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60">
          <h2 className="text-sm font-semibold text-[#1a1d23] dark:text-dark-text">Top Pages</h2>
          <div className="mt-4 space-y-2">
            {loading ? <p className="text-xs text-[#8a8fa8] dark:text-dark-muted">Loading...</p> : null}
            {!loading && (insights?.topPages || []).length === 0 ? (
              <p className="text-xs text-[#8a8fa8] dark:text-dark-muted">No top pages found.</p>
            ) : null}
            {(insights?.topPages || []).map((item) => (
              <div key={item.path} className="rounded-lg border border-[#e8eaf2] bg-white/60 px-3 py-2 dark:border-dark-border dark:bg-dark-card">
                <p className="truncate text-xs font-semibold text-[#1a1d23] dark:text-dark-text">{item.path || '/'}</p>
                <p className="mt-1 text-[11px] text-[#616a82] dark:text-dark-muted">
                  {formatNumber(item.views)} views | {formatNumber(item.uniqueVisitors)} unique visitors
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60">
        <h2 className="text-sm font-semibold text-[#1a1d23] dark:text-dark-text">Audience Countries</h2>
        <div className="mt-4 space-y-2">
          {loading ? <p className="text-xs text-[#8a8fa8] dark:text-dark-muted">Loading...</p> : null}
          {!loading && topCountries.length === 0 ? <p className="text-xs text-[#8a8fa8] dark:text-dark-muted">No country data found.</p> : null}
          {topCountries.map((row) => (
            <div key={row.country} className="flex items-center justify-between rounded-lg border border-[#e8eaf2] bg-white/60 px-3 py-2 text-xs dark:border-dark-border dark:bg-dark-card">
              <span className="font-semibold text-[#1a1d23] dark:text-dark-text">{row.country}</span>
              <span className="text-[#616a82] dark:text-dark-muted">{formatNumber(row.count)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
