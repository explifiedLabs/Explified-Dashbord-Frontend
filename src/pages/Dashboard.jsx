import React, { useEffect, useMemo, useState } from 'react'
import { Activity, Download, Eye, Globe, LogIn, SlidersHorizontal, UserPlus, Users } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { io } from 'socket.io-client'
import { MetricStatCard } from '../components/dashboard'
import {
  getTrackingBreakdown,
  getTrackingChart,
  getTrackingCumulative,
  getTrackingInsights,
  getTrackingRealtime,
} from '../services/api/trackingAnalyticsApi'

const timeOptions = ['7 D', '15 D', '30 D']
const pieColors = ['#1E293B', '#4EA8DE', '#90E0EF', '#A3B18A', '#F4A261', '#E76F51', '#6C757D']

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

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState('7 D')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cumulative, setCumulative] = useState(null)
  const [chart, setChart] = useState(null)
  const [breakdown, setBreakdown] = useState({})
  const [insights, setInsights] = useState({ topPages: [], countries: {}, referrerSources: [] })
  const [realtime, setRealtime] = useState(null)

  useEffect(() => {
    let ignore = false
    const loadData = async () => {
      setLoading(true)
      setError('')
      try {
        const period = toApiPeriod(timeRange)
        const [cumulativeData, chartData, breakdownData, insightsData, realtimeData] = await Promise.all([
          getTrackingCumulative({ period }),
          getTrackingChart({ period }),
          getTrackingBreakdown({ period }),
          getTrackingInsights({ period }),
          getTrackingRealtime(),
        ])
        if (ignore) return
        setCumulative(cumulativeData)
        setChart(chartData)
        setBreakdown(breakdownData || {})
        setInsights(insightsData || { topPages: [], countries: {}, referrerSources: [] })
        setRealtime(realtimeData || null)
      } catch (err) {
        if (ignore) return
        setError(err?.message || 'Failed to load dashboard analytics')
      } finally {
        if (!ignore) setLoading(false)
      }
    }
    loadData()
    return () => {
      ignore = true
    }
  }, [timeRange])

  // Listen to instantaneous real-time socket events
  useEffect(() => {
    let ignore = false
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

    const socket = io(apiBaseUrl, {
      transports: ["websocket", "polling"],
      withCredentials: true,
      extraHeaders: {
        "ngrok-skip-browser-warning": "true",
      },
    })

    socket.on("tracking:realtime:global", (payload) => {
      if (!ignore) setRealtime(payload || null)
    })

    // Also fetch initial state once
    const fetchInitial = async () => {
      try {
        const data = await getTrackingRealtime()
        if (!ignore) setRealtime(data || null)
      } catch { /* ignore */ }
    }
    fetchInitial()

    return () => {
      ignore = true
      socket.disconnect()
    }
  }, [])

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

  const trendData = useMemo(() => {
    const dates = chart?.dates || []
    return dates.map((date, index) => ({
      date: date.slice(5),
      pageViews: chart?.pageViews?.[index] || 0,
      sessions: chart?.sessions?.[index] || 0,
      activeUsers: chart?.activeUsers?.[index] || 0,
    }))
  }, [chart])

  const countryData = useMemo(() => {
    return Object.entries(insights?.countries || {})
      .map(([name, value]) => ({ name, value: Number(value || 0) }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 7)
  }, [insights])

  const referrerData = useMemo(() => {
    return (insights?.referrerSources || [])
      .map((item) => ({ source: item.source || 'direct', count: Number(item.count || 0) }))
      .slice(0, 8)
  }, [insights])

  const topPagesData = useMemo(() => {
    return (insights?.topPages || [])
      .map((item) => ({
        path: item.path || '/',
        views: Number(item.views || 0),
      }))
      .slice(0, 8)
  }, [insights])

  const domainBreakdownData = useMemo(() => {
    return Object.entries(breakdown || {})
      .map(([domain, values]) => ({
        domain: domain.replace(/^https?:\/\//, ''), // Remove https:// or http://
        pageViews: Number(values?.pageViews || 0),
        activeUsers: Number(values?.activeUsers || 0),
      }))
      .sort((a, b) => b.pageViews - a.pageViews)
      .slice(0, 8)
  }, [breakdown])

  return (
    <div className="space-y-5">
      <div className="sticky top-3 z-20 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 sm:p-5">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Explified" className="h-10 w-10 shrink-0 rounded-xl object-contain shadow-sm" />
          <div>
            <h1 className="text-[18px] font-bold text-[#1a1d23] dark:text-dark-text">Dashboard</h1>
            <p className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Combined analytics across all domains</p>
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
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 px-3 py-1.5 text-xs font-medium text-[#616a82] transition hover:bg-white dark:bg-dark-card dark:text-dark-muted dark:hover:bg-dark-border backdrop-blur-md">
            <SlidersHorizontal size={13} />
            Filter
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 px-3 py-1.5 text-xs font-medium text-[#616a82] transition hover:bg-white dark:bg-dark-card dark:text-dark-muted dark:hover:bg-dark-border backdrop-blur-md">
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

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60">
          <h2 className="text-sm font-semibold text-[#1a1d23] dark:text-dark-text">Traffic Trend</h2>
          <div className="mt-4 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8eaf2" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="pageViews" stroke="#1E293B" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="sessions" stroke="#4EA8DE" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="activeUsers" stroke="#90E0EF" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60">
          <h2 className="text-sm font-semibold text-[#1a1d23] dark:text-dark-text">User Countries</h2>
          <div className="mt-4 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={countryData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={2}>
                  {countryData.map((entry, index) => (
                    <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
            {countryData.map((country, index) => (
              <div key={country.name} className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 text-[#616a82] dark:text-dark-muted">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: pieColors[index % pieColors.length] }} />
                  {country.name}
                </span>
                <span className="font-semibold text-[#1a1d23] dark:text-dark-text">{formatNumber(country.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
        <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60">
          <h2 className="text-sm font-semibold text-[#1a1d23] dark:text-dark-text">Top Pages</h2>
          <div className="mt-4 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topPagesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8eaf2" />
                <XAxis dataKey="path" tick={{ fontSize: 10 }} interval={0} angle={0} height={70} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="views" radius={[4, 4, 0, 0]}>
                  {topPagesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#1E293B' : '#4EA8DE'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60">
          <h2 className="text-sm font-semibold text-[#1a1d23] dark:text-dark-text">Traffic Sources</h2>
          <div className="mt-4 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={referrerData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e8eaf2" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="source" type="category" width={120} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {referrerData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#4EA8DE' : '#90E0EF'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60">
        <h2 className="text-sm font-semibold text-[#1a1d23] dark:text-dark-text">Domain Performance</h2>
        <div className="mt-4 h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={domainBreakdownData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8eaf2" />
              <XAxis dataKey="domain" tick={{ fontSize: 10 }} interval={0} angle={0} height={70} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="pageViews" fill="#1E293B" radius={[4, 4, 0, 0]} />
              <Bar dataKey="activeUsers" fill="#90E0EF" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {loading ? (
        <div className="text-xs font-medium text-[#8a8fa8] dark:text-dark-muted">Refreshing dashboard data...</div>
      ) : null}
    </div>
  )
}
