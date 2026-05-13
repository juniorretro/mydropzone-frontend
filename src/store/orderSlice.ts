import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { Order, OrderStatus, Courier, PaginatedResponse } from '../types'
import orderService from '../services/orderService'

interface OrderState {
  orders: Order[]
  couriers: Courier[]
  currentOrder: Order | null
  loading: boolean
  couriersLoading: boolean
  error: string | null
  totalCount: number
  currentPage: number
  totalPages: number
  filterStatus: string
  searchQuery: string
}

const initialState: OrderState = {
  orders: [],
  couriers: [],
  currentOrder: null,
  loading: false,
  couriersLoading: false,
  error: null,
  totalCount: 0,
  currentPage: 1,
  totalPages: 1,
  filterStatus: '',
  searchQuery: '',
}

export const fetchOrders = createAsyncThunk(
  'orders/fetchAll',
  async (params?: { status?: string; page?: number; search?: string }) => {
    return await orderService.getOrders(params)
  }
)

export const fetchOrder = createAsyncThunk(
  'orders/fetchOne',
  async (id: string) => await orderService.getOrder(id)
)

export const fetchCouriers = createAsyncThunk(
  'orders/fetchCouriers',
  async () => await orderService.getCouriers()
)

export const updateOrderStatus = createAsyncThunk(
  'orders/updateStatus',
  async ({ id, status }: { id: string; status: OrderStatus }) => {
    return await orderService.updateStatus(id, status)
  }
)

export const assignCourier = createAsyncThunk(
  'orders/assignCourier',
  async ({ orderId, courierId }: { orderId: string; courierId: string }) => {
    return await orderService.assignCourier(orderId, courierId)
  }
)

export const acceptOrderAction = createAsyncThunk(
  'orders/acceptOrder',
  async ({ orderId, courierId }: { orderId: string; courierId: string }) => {
    return await orderService.acceptOrder(orderId, courierId)
  }
)

export const startDeliveryAction = createAsyncThunk(
  'orders/startDelivery',
  async ({ orderId, courierId }: { orderId: string; courierId: string }) => {
    return await orderService.startDelivery(orderId, courierId)
  }
)

export const createCourier = createAsyncThunk(
  'orders/createCourier',
  async (data: Partial<Courier>) => await orderService.createCourier(data)
)

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setFilterStatus: (state, action: PayloadAction<string>) => {
      state.filterStatus = action.payload
      state.currentPage = 1
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
      state.currentPage = 1
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
    },
    clearCurrentOrder: (state) => { state.currentOrder = null },
    clearError: (state) => { state.error = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => { state.loading = true; state.error = null })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false
        state.orders = action.payload.data
        state.totalCount = action.payload.total
        state.totalPages = action.payload.totalPages
        state.currentPage = action.payload.page
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Erreur'
      })
      .addCase(fetchOrder.fulfilled, (state, action) => {
        state.currentOrder = action.payload
      })
      .addCase(fetchCouriers.pending, (state) => { state.couriersLoading = true })
      .addCase(fetchCouriers.fulfilled, (state, action) => {
        state.couriersLoading = false
        state.couriers = action.payload
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const idx = state.orders.findIndex(o => o.id === action.payload.id)
        if (idx !== -1) state.orders[idx] = action.payload
        if (state.currentOrder?.id === action.payload.id) state.currentOrder = action.payload
      })
      .addCase(assignCourier.fulfilled, (state, action) => {
        const idx = state.orders.findIndex(o => o.id === action.payload.id)
        if (idx !== -1) state.orders[idx] = action.payload
        if (state.currentOrder?.id === action.payload.id) state.currentOrder = action.payload
      })
      .addCase(acceptOrderAction.fulfilled, (state, action) => {
        const idx = state.orders.findIndex(o => o.id === action.payload.id)
        if (idx !== -1) state.orders[idx] = action.payload
      })
      .addCase(startDeliveryAction.fulfilled, (state, action) => {
        const idx = state.orders.findIndex(o => o.id === action.payload.id)
        if (idx !== -1) state.orders[idx] = action.payload
      })
      .addCase(createCourier.fulfilled, (state, action) => {
        state.couriers.push(action.payload)
      })
  },
})

export const { setFilterStatus, setSearchQuery, setPage, clearCurrentOrder, clearError } = orderSlice.actions
export default orderSlice.reducer
