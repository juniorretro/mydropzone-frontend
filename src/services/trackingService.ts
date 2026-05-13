import { TrackingInfo, LatLng, TrackingEvent } from '../types'
import { MOCK_ORDERS, MOCK_COURIERS } from './orderService'
import api from './api'

// Génère une route simulée entre deux points (interpolation linéaire avec bruit léger)
function generateRoute(from: LatLng, to: LatLng, steps = 12): LatLng[] {
  const route: LatLng[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const lat = from[0] + (to[0] - from[0]) * t + (Math.random() - 0.5) * 0.002 * (1 - Math.abs(t - 0.5) * 2)
    const lng = from[1] + (to[1] - from[1]) * t + (Math.random() - 0.5) * 0.003 * (1 - Math.abs(t - 0.5) * 2)
    route.push([lat, lng])
  }
  route[0] = from
  route[route.length - 1] = to
  return route
}

// Estime le temps de trajet en minutes (très simplifié)
function estimateArrival(from: LatLng, courierPos: LatLng, to: LatLng): string {
  const R = 6371
  const dLat = (to[0] - courierPos[0]) * Math.PI / 180
  const dLon = (to[1] - courierPos[1]) * Math.PI / 180
  const a = Math.sin(dLat/2)**2 + Math.cos(courierPos[0]*Math.PI/180) * Math.cos(to[0]*Math.PI/180) * Math.sin(dLon/2)**2
  const dist = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  const minutes = Math.round(dist / 0.5) // ~30 km/h en ville
  if (minutes < 2) return 'Moins de 2 min'
  if (minutes < 60) return `${minutes} min`
  return `${Math.round(minutes/60)}h${minutes%60 > 0 ? minutes%60+'min' : ''}`
}

import { io as socketClient, Socket } from 'socket.io-client'

const API_BASE = import.meta.env.VITE_API_URL || 'https://mydropzone-api.onrender.com/v1'
const SOCKET_URL = API_BASE.replace('/v1', '')

let socket: Socket | null = null

function getSocket(): Socket {
  if (!socket) {
    socket = socketClient(SOCKET_URL, { transports: ['websocket', 'polling'] })
  }
  return socket
}

const trackingService = {
  getTracking: async (orderId: string): Promise<TrackingInfo> => {
    return await api.get(`/tracking/${orderId}`)
  },

  subscribeToTracking: (orderId: string, onUpdate: (pos: LatLng) => void): (() => void) => {
    const s = getSocket()
    s.emit('tracking:subscribe', orderId)
    s.on('tracking:update', (data: { lat: number; lng: number }) => {
      onUpdate([data.lat, data.lng])
    })
    return () => {
      s.off('tracking:update')
    }
  },

  emitCourierPosition: (courierId: string, orderId: string, lat: number, lng: number) => {
    getSocket().emit('courier:position', { courierId, orderId, lat, lng })
  },
}

export default trackingService
