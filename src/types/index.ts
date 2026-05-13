// ==============================
// CORE TYPES — My DropZone
// ==============================

export type OrderStatus = 'pending' | 'accepted' | 'in_progress' | 'delivered' | 'cancelled'
export type OrderType = 'local' | 'intercity'
export type ServiceSpeed = 'normal' | 'express'
export type VehicleType = 'moto' | 'voiture' | 'velo'
export type CourierStatus = 'active' | 'idle' | 'offline'

// Tarifs par ville et vitesse
export const CITY_PRICING: Record<string, { normal: number; express: number }> = {
  'Douala':    { normal: 2000, express: 4000 },
  'Yaoundé':   { normal: 1500, express: 3000 },
  'Bafoussam': { normal: 1500, express: 3000 },
  'Buea':      { normal: 1500, express: 3000 },
  'Limbe':     { normal: 1500, express: 3000 },
  'Bamenda':   { normal: 1500, express: 3000 },
  'default':   { normal: 2000, express: 4000 },
}

// ---- ORDER ----
export interface Order {
  id: string
  clientName: string
  clientPhone: string
  receiverName: string
  receiverPhone: string
  pickupAddress: string
  deliveryAddress: string
  pickupCity?: string
  deliveryCity?: string
  packageType: string
  weight?: number
  description?: string
  instructions?: string
  orderType: OrderType
  serviceSpeed: ServiceSpeed
  status: OrderStatus
  courierId?: string
  courierName?: string
  amount: number
  createdAt: string
  updatedAt: string
  pickupCoords?: LatLng
  deliveryCoords?: LatLng
}

export interface CreateOrderPayload {
  clientName: string
  clientPhone: string
  receiverName: string
  receiverPhone: string
  pickupAddress: string
  deliveryAddress: string
  pickupCity?: string
  deliveryCity?: string
  packageType: string
  weight?: number
  description?: string
  instructions?: string
  orderType: OrderType
  serviceSpeed: ServiceSpeed
}

export interface CreateOrderResponse {
  orderId: string
  whatsappLink: string
  amount: number
}

// ---- COURIER ----
export interface Courier {
  id: string
  name: string
  phone: string
  zone: string
  vehicle: VehicleType
  totalOrders: number
  rating: number
  status: CourierStatus
  currentLocation?: LatLng
  acceptedOrders?: string[]
  activeOrderId?: string
}

export interface CreateCourierPayload {
  name: string
  phone: string
  zone: string
  vehicle: VehicleType
}

// ---- TRACKING ----
export type LatLng = [number, number]

export interface TrackingInfo {
  orderId: string
  status: OrderStatus
  origin: LatLng
  destination: LatLng
  courierPosition?: LatLng
  courier?: Courier
  estimatedArrival?: string
  events: TrackingEvent[]
  routePolyline?: LatLng[]
}

export interface TrackingEvent {
  id: string
  status: OrderStatus
  message: string
  timestamp: string
  location?: string
}

// ---- AUTH ----
export interface LoginPayload {
  email: string
  password: string
}

export interface AuthUser {
  id: string
  email: string
  role: 'admin' | 'superadmin' | 'courier'
  name: string
  courierId?: string
}

export interface LoginResponse {
  token: string
  user: AuthUser
}

// ---- STATS ----
export interface DashboardStats {
  totalOrders: number
  inProgress: number
  delivered: number
  cancelled: number
  revenue: number
  revenueChange: number
  ordersChange: number
  averageDeliveryTime: string
  successRate: number
}

// ---- API ----
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface ApiError {
  message: string
  statusCode: number
  error?: string
}
