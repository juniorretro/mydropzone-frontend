import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import orderReducer from './orderSlice'
import trackingReducer from './trackingSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    orders: orderReducer,
    tracking: trackingReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
