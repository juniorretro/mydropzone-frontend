import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '../store'
import { login, logout, clearError } from '../store/authSlice'
import { LoginPayload } from '../types'

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { isAuthenticated, user, loading, error } = useSelector((s: RootState) => s.auth)

  const handleLogin = (payload: LoginPayload) => dispatch(login(payload))
  const handleLogout = () => dispatch(logout())
  const handleClearError = () => dispatch(clearError())

  return { isAuthenticated, user, loading, error, login: handleLogin, logout: handleLogout, clearError: handleClearError }
}
