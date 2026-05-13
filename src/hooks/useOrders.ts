import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '../store'
import {
  fetchOrders, fetchCouriers, updateOrderStatus,
  assignCourier, createCourier, setFilterStatus,
  setSearchQuery, setPage,
} from '../store/orderSlice'
import { OrderStatus, Courier } from '../types'

export const useOrders = () => {
  const dispatch = useDispatch<AppDispatch>()
  const state = useSelector((s: RootState) => s.orders)

  const loadOrders = (params?: { status?: string; page?: number; search?: string }) =>
    dispatch(fetchOrders(params))

  const loadCouriers = () => dispatch(fetchCouriers())

  const changeStatus = (id: string, status: OrderStatus) =>
    dispatch(updateOrderStatus({ id, status }))

  const assignCourierToOrder = (orderId: string, courierId: string) =>
    dispatch(assignCourier({ orderId, courierId }))

  const addCourier = (data: Partial<Courier>) =>
    dispatch(createCourier(data))

  const filterByStatus = (status: string) => dispatch(setFilterStatus(status))
  const search = (q: string) => dispatch(setSearchQuery(q))
  const goToPage = (page: number) => dispatch(setPage(page))

  return {
    ...state,
    loadOrders,
    loadCouriers,
    changeStatus,
    assignCourierToOrder,
    addCourier,
    filterByStatus,
    search,
    goToPage,
  }
}
