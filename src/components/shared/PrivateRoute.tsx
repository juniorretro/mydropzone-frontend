import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

export const PrivateRoute: React.FC = () => {
  const { isAuthenticated } = useSelector((s: RootState) => s.auth)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />
  }
  return <Outlet />
}
