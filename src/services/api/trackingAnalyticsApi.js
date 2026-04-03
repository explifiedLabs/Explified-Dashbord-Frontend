import apiClient from './client'

const normalizePeriod = (period) => {
  if (!period) return '7d'
  const value = String(period).trim().toLowerCase()
  if (value === '7 d' || value === '7d') return '7d'
  if (value === '15 d' || value === '15d') return '15d'
  if (value === '30 d' || value === '30d') return '30d'
  return '7d'
}

const buildParams = ({ period, domain } = {}) => {
  const params = { period: normalizePeriod(period) }
  if (domain) {
    params.domain = domain
  }
  return params
}

export const getTrackingCumulative = async ({ period, domain } = {}) => {
  const response = await apiClient.get('/api/tracking/analytics/cumulative', {
    params: buildParams({ period, domain }),
  })
  return response.data
}

export const getTrackingChart = async ({ period, domain } = {}) => {
  const response = await apiClient.get('/api/tracking/analytics/chart', {
    params: buildParams({ period, domain }),
  })
  return response.data
}

export const getTrackingBreakdown = async ({ period } = {}) => {
  const response = await apiClient.get('/api/tracking/analytics/breakdown', {
    params: { period: normalizePeriod(period) },
  })
  return response.data
}

export const getTrackingInsights = async ({ period, domain } = {}) => {
  const response = await apiClient.get('/api/tracking/analytics/insights', {
    params: buildParams({ period, domain }),
  })
  return response.data
}

export const getTrackingRealtime = async ({ domain } = {}) => {
  const response = await apiClient.get('/api/tracking/analytics/realtime', {
    params: domain ? { domain } : undefined,
  })
  return response.data
}

