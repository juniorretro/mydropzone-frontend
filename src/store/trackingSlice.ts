import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { TrackingInfo, LatLng } from '../types'
import trackingService from '../services/trackingService'

interface TrackingState {
  tracking: TrackingInfo | null
  loading: boolean
  error: string | null
}

const initialState: TrackingState = { tracking: null, loading: false, error: null }

export const fetchTracking = createAsyncThunk(
  'tracking/fetch',
  async (orderId: string, { rejectWithValue }) => {
    try {
      return await trackingService.getTracking(orderId)
    } catch (err: any) {
      return rejectWithValue(err.message || 'Commande introuvable')
    }
  }
)

const trackingSlice = createSlice({
  name: 'tracking',
  initialState,
  reducers: {
    updateCourierPosition: (state, action: PayloadAction<LatLng>) => {
      if (state.tracking) state.tracking.courierPosition = action.payload
    },
    clearTracking: (state) => {
      state.tracking = null
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTracking.pending, (state) => { state.loading = true; state.error = null })
      .addCase(fetchTracking.fulfilled, (state, action) => {
        state.loading = false
        state.tracking = action.payload
      })
      .addCase(fetchTracking.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const { updateCourierPosition, clearTracking } = trackingSlice.actions
export default trackingSlice.reducer
