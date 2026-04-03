import { configureStore } from '@reduxjs/toolkit'
import uiReducer from '../features/ui/uiSlice'
import domainsReducer from '../features/domains/domainsSlice'

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    domains: domainsReducer,
  },
})
