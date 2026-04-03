import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import apiClient from '../../services/api/client'

export const fetchDomains = createAsyncThunk(
  'domains/fetchDomains',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/api/tracking/domains')
      return response.data
    } catch (error) {
      return rejectWithValue(error)
    }
  },
)

export const fetchDomainById = createAsyncThunk(
  'domains/fetchDomainById',
  async (domainId, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(`/api/tracking/domains/${domainId}`)
      return response.data
    } catch (error) {
      return rejectWithValue(error)
    }
  },
)

export const createDomain = createAsyncThunk(
  'domains/createDomain',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post('/api/tracking/domains', payload)
      return response.data
    } catch (error) {
      return rejectWithValue(error)
    }
  },
)

export const updateDomain = createAsyncThunk(
  'domains/updateDomain',
  async ({ domainId, payload }, { rejectWithValue }) => {
    try {
      const response = await apiClient.put(`/api/tracking/domains/${domainId}`, payload)
      return response.data
    } catch (error) {
      return rejectWithValue(error)
    }
  },
)

export const deleteDomain = createAsyncThunk(
  'domains/deleteDomain',
  async (domainId, { rejectWithValue }) => {
    try {
      await apiClient.delete(`/api/tracking/domains/${domainId}`)
      return domainId
    } catch (error) {
      return rejectWithValue(error)
    }
  },
)

export const resetDomainApiKey = createAsyncThunk(
  'domains/resetDomainApiKey',
  async (domainId, { rejectWithValue }) => {
    try {
      const response = await apiClient.post(`/api/tracking/domains/${domainId}/reset-api-key`)
      return { domainId, apiKey: response.data?.apiKey || '' }
    } catch (error) {
      return rejectWithValue(error)
    }
  },
)

const initialState = {
  items: [],
  selectedDomainId: null,
  selectedDomainDetails: null,
  resetApiKeyResult: null,
  status: 'idle',
  detailsStatus: 'idle',
  mutateStatus: 'idle',
  error: null,
}

const domainsSlice = createSlice({
  name: 'domains',
  initialState,
  reducers: {
    setSelectedDomainId(state, action) {
      state.selectedDomainId = action.payload
    },
    clearResetApiKeyResult(state) {
      state.resetApiKeyResult = null
    },
    clearDomainsError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDomains.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchDomains.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = Array.isArray(action.payload) ? action.payload : []
        if (!state.selectedDomainId && state.items.length > 0) {
          state.selectedDomainId = state.items[0]?._id || null
        }
      })
      .addCase(fetchDomains.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error
      })
      .addCase(fetchDomainById.pending, (state) => {
        state.detailsStatus = 'loading'
        state.error = null
      })
      .addCase(fetchDomainById.fulfilled, (state, action) => {
        state.detailsStatus = 'succeeded'
        state.selectedDomainDetails = action.payload
        if (action.payload?._id) {
          state.selectedDomainId = action.payload._id
        }
      })
      .addCase(fetchDomainById.rejected, (state, action) => {
        state.detailsStatus = 'failed'
        state.error = action.payload || action.error
      })
      .addCase(createDomain.pending, (state) => {
        state.mutateStatus = 'loading'
        state.error = null
      })
      .addCase(createDomain.fulfilled, (state, action) => {
        state.mutateStatus = 'succeeded'
        if (action.payload?._id) {
          state.items.unshift(action.payload)
          state.selectedDomainId = action.payload._id
        }
      })
      .addCase(createDomain.rejected, (state, action) => {
        state.mutateStatus = 'failed'
        state.error = action.payload || action.error
      })
      .addCase(updateDomain.pending, (state) => {
        state.mutateStatus = 'loading'
        state.error = null
      })
      .addCase(updateDomain.fulfilled, (state, action) => {
        state.mutateStatus = 'succeeded'
        const updated = action.payload
        const index = state.items.findIndex((item) => item._id === updated?._id)
        if (index !== -1) {
          state.items[index] = updated
        }
        if (state.selectedDomainDetails?._id === updated?._id) {
          state.selectedDomainDetails = updated
        }
      })
      .addCase(updateDomain.rejected, (state, action) => {
        state.mutateStatus = 'failed'
        state.error = action.payload || action.error
      })
      .addCase(deleteDomain.pending, (state) => {
        state.mutateStatus = 'loading'
        state.error = null
      })
      .addCase(deleteDomain.fulfilled, (state, action) => {
        state.mutateStatus = 'succeeded'
        state.items = state.items.filter((item) => item._id !== action.payload)
        if (state.selectedDomainId === action.payload) {
          state.selectedDomainId = state.items[0]?._id || null
        }
        if (state.selectedDomainDetails?._id === action.payload) {
          state.selectedDomainDetails = null
        }
      })
      .addCase(deleteDomain.rejected, (state, action) => {
        state.mutateStatus = 'failed'
        state.error = action.payload || action.error
      })
      .addCase(resetDomainApiKey.pending, (state) => {
        state.mutateStatus = 'loading'
        state.error = null
      })
      .addCase(resetDomainApiKey.fulfilled, (state, action) => {
        state.mutateStatus = 'succeeded'
        state.resetApiKeyResult = action.payload
      })
      .addCase(resetDomainApiKey.rejected, (state, action) => {
        state.mutateStatus = 'failed'
        state.error = action.payload || action.error
      })
  },
})

export const { setSelectedDomainId, clearResetApiKeyResult, clearDomainsError } = domainsSlice.actions

export default domainsSlice.reducer
