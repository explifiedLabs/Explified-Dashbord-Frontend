import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  timeRange: '7d',
  isFilterPanelOpen: false,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTimeRange(state, action) {
      state.timeRange = action.payload
    },
    setFilterPanelOpen(state, action) {
      state.isFilterPanelOpen = action.payload
    },
  },
})

export const { setTimeRange, setFilterPanelOpen } = uiSlice.actions

export default uiSlice.reducer
