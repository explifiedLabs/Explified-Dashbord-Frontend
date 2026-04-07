import React, { useEffect, useMemo, useState } from 'react'
import { Activity, Download, Eye, Globe, LogIn, SlidersHorizontal, Sparkles, UserPlus, Users } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { io } from 'socket.io-client'
import { MetricStatCard } from '../components/dashboard'
import { getTrackingChart, getTrackingCumulative, getTrackingInsights, getTrackingRealtime } from '../services/api/trackingAnalyticsApi'
import { getTrackingDomains } from '../services/api/trackingDomainsApi'

const timeOptions = ['7 D', '15 D', '30 D']
const chartColors = ['#064E3B', '#059669', '#10B981', '#34D399', '#6EE7B7', '#A7F3D0']
const analyticsAccent = '#064E3B'
const analyticsAccentSoft = '#0F766E'

const toApiPeriod = (value) => (value === '15 D' ? '15d' : value === '30 D' ? '30d' : '7d')
const formatNumber = (value) => Number(value || 0).toLocaleString('en-IN')
const hostFromUrl = (value) => {
  try {
    return new URL(value).hostname
  } catch {
    return ''
  }
}
const formatChange = (value) => {
  const n = Number(value || 0)
  const p = n > 0 ? '↑' : n < 0 ? '↓' : '→'
  return `${p} ${Math.abs(n).toFixed(2)}%`
}
const axisMax = (list) => {
  const max = Math.max(0, ...list.map((v) => Number(v || 0)))
  return max > 0 ? Math.ceil(max * 1.15) : 10
}

function FilterSelect({ value, onChange, children }) {
  return (
    <select
      value={value}
      onChange={onChange}
      className="w-full rounded-md border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card px-2.5 py-2 text-xs font-medium text-[#616a82] dark:text-dark-muted outline-none"
    >
      {children}
    </select>
  )
}

function ChartCard({ title, children }) {
  return (
    <div className="min-w-0 rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60">
      <h2 className="text-sm font-semibold text-[#1a1d23] dark:text-dark-text">{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  )
}

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('7 D')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [domains, setDomains] = useState([])
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedDomain, setSelectedDomain] = useState('')
  const [selectedOrigin, setSelectedOrigin] = useState('all')
  const [selectedScope, setSelectedScope] = useState('all')
  const [cumulative, setCumulative] = useState(null)
  const [chart, setChart] = useState(null)
  const [insights, setInsights] = useState({ topPages: [], countries: {}, referrerSources: [] })
  const [realtime, setRealtime] = useState(null)

  useEffect(() => {
    let ignore = false
    ;(async () => {
      try {
        const list = await getTrackingDomains()
        if (ignore) return
        const safe = Array.isArray(list) ? list : []
        setDomains(safe)
        setSelectedDomain((prev) => prev || safe[0]?.domain || 'explified.com')
      } catch {
        if (!ignore) setSelectedDomain((prev) => prev || 'explified.com')
      }
    })()
    return () => {
      ignore = true
    }
  }, [])

  const selectedDomainConfig = useMemo(() => domains.find((d) => d.domain === selectedDomain) || null, [domains, selectedDomain])
  const originOptions = useMemo(() => (Array.isArray(selectedDomainConfig?.allowedOrigins) ? selectedDomainConfig.allowedOrigins : []), [selectedDomainConfig])
  const effectiveDomain = useMemo(() => (selectedOrigin !== 'all' ? hostFromUrl(selectedOrigin) || selectedDomain : selectedDomain) || 'explified.com', [selectedDomain, selectedOrigin])

  useEffect(() => {
    if (!effectiveDomain) return
    let ignore = false
    ;(async () => {
      setLoading(true)
      setError('')
      try {
        const period = toApiPeriod(timeRange)
        const [a, b, c, d] = await Promise.all([
          getTrackingCumulative({ period, domain: effectiveDomain }),
          getTrackingChart({ period, domain: effectiveDomain }),
          getTrackingInsights({ period, domain: effectiveDomain }),
          getTrackingRealtime({ domain: effectiveDomain }),
        ])
        if (ignore) return
        setCumulative(a)
        setChart(b)
        setInsights(c || { topPages: [], countries: {}, referrerSources: [] })
        setRealtime(d || null)
      } catch (err) {
        if (!ignore) setError(err?.message || 'Failed to load analytics')
      } finally {
        if (!ignore) setLoading(false)
      }
    })()
    return () => {
      ignore = true
    }
  }, [timeRange, effectiveDomain, selectedScope])

  // Listen to instantaneous real-time socket events for specific domain
  useEffect(() => {
    if (!effectiveDomain) return
    let ignore = false
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

    const socket = io(apiBaseUrl, {
      transports: ["websocket", "polling"],
      withCredentials: true,
      extraHeaders: {
        "ngrok-skip-browser-warning": "true",
      },
    })

    socket.emit('subscribe-domain', effectiveDomain)

    socket.on('tracking:realtime:update', (payload) => {
      if (!ignore) setRealtime(payload || null)
    })

    // Fallback: fetch initial state once
    const fetchInitial = async () => {
      try {
        const data = await getTrackingRealtime({ domain: effectiveDomain })
        if (!ignore) setRealtime(data || null)
      } catch { /* ignore */ }
    }
    fetchInitial()

    return () => {
      ignore = true
      socket.emit('unsubscribe-domain', effectiveDomain)
      socket.disconnect()
    }
  }, [effectiveDomain])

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
    if (dates.length === 0) return Array.from({ length: 7 }, (_, i) => ({ date: `D${i + 1}`, pageViews: 0, sessions: 0, activeUsers: 0 }))
    return dates.map((date, i) => ({ date: date.slice(5), pageViews: chart?.pageViews?.[i] || 0, sessions: chart?.sessions?.[i] || 0, activeUsers: chart?.activeUsers?.[i] || 0 }))
  }, [chart])

  const countries = useMemo(() => {
    const list = Object.entries(insights?.countries || {}).map(([name, value]) => ({ name, value: Number(value || 0) })).sort((a, b) => b.value - a.value).slice(0, 7)
    return list.length ? list : [{ name: 'No Data', value: 1 }]
  }, [insights])
  const hasCountryData = useMemo(() => Object.keys(insights?.countries || {}).length > 0, [insights])

  const topPages = useMemo(() => (insights?.topPages || []).map((x) => ({ path: x.path || '/', views: Number(x.views || 0) })).slice(0, 8), [insights])
  const sources = useMemo(() => (insights?.referrerSources || []).map((x) => ({ source: x.source || 'direct', count: Number(x.count || 0) })).slice(0, 8), [insights])
  const trendMax = useMemo(() => axisMax(trendData.flatMap((x) => [x.pageViews, x.sessions, x.activeUsers])), [trendData])
  const topPagesMax = useMemo(() => axisMax(topPages.map((x) => x.views)), [topPages])
  const sourcesMax = useMemo(() => axisMax(sources.map((x) => x.count)), [sources])

  return (
    <div className="space-y-5">
      <div className="sticky top-3 z-20 rounded-xl border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#064E3B] text-white shadow-sm"><Sparkles size={20} /></div>
            <div><h1 className="text-[18px] font-bold text-[#1a1d23] dark:text-dark-text">Explified Analytics</h1><p className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Domain: {effectiveDomain || '-'}</p></div>
          </div>
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
            <div className="flex flex-wrap rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 p-0.5 backdrop-blur-md dark:bg-dark-card">
              {timeOptions.map((option) => <button key={option} onClick={() => setTimeRange(option)} className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${timeRange === option ? 'bg-[#064E3B] text-white' : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'}`}>{option}</button>)}
            </div>
            <button type="button" onClick={() => setIsFilterOpen((p) => !p)} className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition"><SlidersHorizontal size={13} />Filter</button>
            <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition"><Download size={13} />Export</button>
          </div>
        </div>

        <div className="mt-4 flex flex-row items-center gap-2 rounded-[10px] border border-[#e8eaf2] dark:border-dark-border bg-white/60 p-3 backdrop-blur-sm">
          <div className="min-w-0 flex-1"><FilterSelect value={selectedDomain} onChange={(e) => { setSelectedDomain(e.target.value); setSelectedOrigin('all') }}><option value="">Select domain</option>{domains.map((d) => <option key={d._id} value={d.domain}>{d.domain}</option>)}</FilterSelect></div>
          <div className="min-w-0 flex-1"><FilterSelect value={selectedOrigin} onChange={(e) => setSelectedOrigin(e.target.value)}><option value="all">All origins</option>{originOptions.map((o) => <option key={o} value={o}>{o}</option>)}</FilterSelect></div>
          <div className="min-w-0 flex-1"><FilterSelect value={selectedScope} onChange={(e) => setSelectedScope(e.target.value)}><option value="all">All activity</option><option value="engagement">Engagement</option><option value="acquisition">Acquisition</option><option value="retention">Retention</option></FilterSelect></div>
        </div>
        {isFilterOpen ? <div className="mt-2 text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Filters active. Select domain/origin/scope above.</div> : null}
      </div>

      {error ? <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {metricCards.map((m) => <MetricStatCard key={m.key} icon={m.icon} label={m.label} value={formatNumber(m.value)} change={formatChange(m.change)} timeRange={timeRange} isNegative={Number(m.change || 0) < 0} accentColor={analyticsAccent} badgeColor={analyticsAccentSoft} />)}
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <ChartCard title="Realtime Active Users"><p className="text-3xl font-bold text-[#1a1d23]">{formatNumber(realtime?.activeUsers || 0)}</p></ChartCard>
        <ChartCard title="Realtime Page Views"><p className="text-3xl font-bold text-[#1a1d23]">{formatNumber(realtime?.pageViewsLastMinutes || 0)}</p></ChartCard>
        <ChartCard title="Realtime Sessions"><p className="text-3xl font-bold text-[#1a1d23]">{formatNumber(realtime?.sessionsLastMinutes || 0)}</p></ChartCard>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <ChartCard title="Traffic Trend">
          <div className="h-[300px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={320} minHeight={240}>
              <LineChart data={trendData}><CartesianGrid strokeDasharray="3 3" stroke="#e8eaf2" /><XAxis dataKey="date" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} domain={[0, trendMax]} allowDecimals={false} /><Tooltip />
                <Line type="monotone" dataKey="pageViews" stroke={chartColors[0]} strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="sessions" stroke={chartColors[2]} strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="activeUsers" stroke={chartColors[4]} strokeWidth={2} dot={false} />
                <Legend verticalAlign="bottom" align="center" iconType="line" wrapperStyle={{ fontSize: '12px' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Audience Countries">
          <div className="h-[300px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={320} minHeight={240}>
              <PieChart>
                <Pie
                  data={countries}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={90}
                  paddingAngle={2}
                >
                  {countries.map((c, i) => <Cell key={c.name} fill={chartColors[i % chartColors.length]} />)}
                </Pie>
                <Tooltip formatter={(v, _n, p) => [formatNumber(v), p?.payload?.name || 'Country']} />
                <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {!hasCountryData ? <p className="mt-2 text-xs text-[#8a8fa8] dark:text-dark-muted">No audience country data yet.</p> : null}
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
        <ChartCard title="Top Pages">
          <div className="h-[280px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={320} minHeight={220}>
              <BarChart data={topPages}><CartesianGrid strokeDasharray="3 3" stroke="#e8eaf2" /><XAxis dataKey="path" tick={{ fontSize: 10 }} interval={0} angle={0} height={70} /><YAxis width={36} tick={{ fontSize: 11 }} domain={[0, topPagesMax]} allowDecimals={false} /><Tooltip /><Bar dataKey="views" radius={[4, 4, 0, 0]}>{topPages.map((_, i) => <Cell key={`tp-${i}`} fill={chartColors[i % chartColors.length]} />)}</Bar></BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Traffic Sources">
          <div className="h-[280px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={320} minHeight={220}>
              <BarChart data={sources} layout="vertical"><CartesianGrid strokeDasharray="3 3" stroke="#e8eaf2" /><XAxis type="number" tick={{ fontSize: 11 }} domain={[0, sourcesMax]} allowDecimals={false} /><YAxis dataKey="source" type="category" width={100} tick={{ fontSize: 10 }} /><Tooltip /><Bar dataKey="count" radius={[0, 4, 4, 0]}>{sources.map((_, i) => <Cell key={`src-${i}`} fill={chartColors[(i + 1) % chartColors.length]} />)}</Bar></BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {loading ? <div className="text-xs font-medium text-[#8a8fa8] dark:text-dark-muted">Refreshing analytics data...</div> : null}
    </div>
  )
}
