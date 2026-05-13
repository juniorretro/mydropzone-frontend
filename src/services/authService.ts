import { LoginPayload, LoginResponse } from '../types'
import api from './api'

const DEMO_CREDENTIALS = { email: 'admin@mydropzone.cm', password: 'admin123' }

const authService = {
  login: async (payload: LoginPayload): Promise<LoginResponse> => {
    return await api.post('/auth/login', payload)
  },

  logout: async (): Promise<void> => {
    localStorage.removeItem('mdz_token')
  },

  me: async () => {
    return await api.get('/auth/me')
  },
}

export default authService
