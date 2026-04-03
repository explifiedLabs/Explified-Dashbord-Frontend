import apiClient from './client'

export const getTrackingDomains = async () => {
  const response = await apiClient.get('/api/tracking/domains')
  return response.data
}

export const getTrackingDomainById = async (domainId) => {
  const response = await apiClient.get(`/api/tracking/domains/${domainId}`)
  return response.data
}

export const createTrackingDomain = async (payload) => {
  const response = await apiClient.post('/api/tracking/domains', payload)
  return response.data
}

export const updateTrackingDomain = async (domainId, payload) => {
  const response = await apiClient.put(`/api/tracking/domains/${domainId}`, payload)
  return response.data
}

export const deleteTrackingDomain = async (domainId) => {
  const response = await apiClient.delete(`/api/tracking/domains/${domainId}`)
  return response.data
}

export const resetTrackingDomainApiKey = async (domainId) => {
  const response = await apiClient.post(`/api/tracking/domains/${domainId}/reset-api-key`)
  return response.data
}
