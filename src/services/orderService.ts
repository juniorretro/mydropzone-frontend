import { Order, OrderStatus, ServiceSpeed, CreateOrderPayload, CreateOrderResponse, PaginatedResponse, Courier, CITY_PRICING, LatLng } from '../types'
import { generateOrderId } from '../utils/formatters'
import api from './api'

const WA_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '237600000000'

// Coords approximatives des grandes zones au Cameroun
const CITY_COORDS: Record<string, LatLng> = {
  'Douala-Akwa':      [4.048, 9.692],
  'Douala-Bonapriso': [4.061, 9.715],
  'Douala-Bassa':     [4.042, 9.685],
  'Douala-Deido':     [4.055, 9.695],
  'Douala-Bonaberi':  [4.058, 9.670],
  'Douala-Bonanjo':   [4.052, 9.705],
  'Yaoundé':          [3.848, 11.502],
  'Bafoussam':        [5.476, 10.418],
  'Buea':             [4.154, 9.241],
  'Limbe':            [4.022, 9.195],
  'Bamenda':          [5.959, 10.146],
}

function getDefaultCoords(city?: string, address?: string): LatLng {
  if (city && CITY_COORDS[city]) return CITY_COORDS[city]
  if (address) {
    const lower = address.toLowerCase()
    if (lower.includes('akwa'))      return CITY_COORDS['Douala-Akwa']
    if (lower.includes('bonapriso')) return CITY_COORDS['Douala-Bonapriso']
    if (lower.includes('bassa'))     return CITY_COORDS['Douala-Bassa']
    if (lower.includes('deido'))     return CITY_COORDS['Douala-Deido']
    if (lower.includes('bonaberi'))  return CITY_COORDS['Douala-Bonaberi']
    if (lower.includes('bonanjo'))   return CITY_COORDS['Douala-Bonanjo']
  }
  return [4.048, 9.692] // Douala centre par défaut
}

// ---- MOCK DATA ----
export const MOCK_ORDERS: Order[] = [
  {
    id: 'MDZ-2024-001', clientName: 'Jean Kamga', clientPhone: '+237 677 100 001',
    receiverName: 'Marie Ateba', receiverPhone: '+237 677 200 001',
    pickupAddress: 'Akwa, face au rond-point Deido', deliveryAddress: 'Bonapriso, Rue des Cocotiers',
    pickupCity: 'Douala', deliveryCity: 'Douala',
    orderType: 'local', serviceSpeed: 'express',
    packageType: 'Petit colis (< 5kg)', weight: 2.5,
    status: 'in_progress', courierId: '1', courierName: 'Kevin Fotso',
    amount: 4000, createdAt: '2024-11-20T14:32:00', updatedAt: '2024-11-20T15:10:00',
    pickupCoords: [4.048, 9.692], deliveryCoords: [4.061, 9.715],
  },
  {
    id: 'MDZ-2024-002', clientName: 'Sophie Nkeng', clientPhone: '+237 677 100 002',
    receiverName: 'Paul Essam', receiverPhone: '+237 677 200 002',
    pickupAddress: 'Yaoundé Centre, Biyem-Assi', deliveryAddress: 'Douala, Akwa Centre',
    pickupCity: 'Yaoundé', deliveryCity: 'Douala',
    orderType: 'intercity', serviceSpeed: 'normal',
    packageType: 'Document', weight: 0.5,
    status: 'pending', courierName: '—', amount: 5000,
    createdAt: '2024-11-20T15:10:00', updatedAt: '2024-11-20T15:10:00',
    pickupCoords: [3.848, 11.502], deliveryCoords: [4.048, 9.692],
  },
  {
    id: 'MDZ-2024-003', clientName: 'André Biya', clientPhone: '+237 677 100 003',
    receiverName: 'Claire Tong', receiverPhone: '+237 677 200 003',
    pickupAddress: 'Bassa, Quartier Industriel', deliveryAddress: 'Kotto, Rue de la Paix',
    pickupCity: 'Douala', deliveryCity: 'Douala',
    orderType: 'local', serviceSpeed: 'normal',
    packageType: 'Document', weight: 0.2,
    status: 'delivered', courierId: '2', courierName: 'Paul Mvondo',
    amount: 2000, createdAt: '2024-11-20T11:00:00', updatedAt: '2024-11-20T13:20:00',
    pickupCoords: [4.042, 9.685], deliveryCoords: [4.055, 9.708],
  },
  {
    id: 'MDZ-2024-004', clientName: 'Fatima Njoya', clientPhone: '+237 677 100 004',
    receiverName: 'Ibrahim Sali', receiverPhone: '+237 677 200 004',
    pickupAddress: 'Bafoussam, Marché A', deliveryAddress: 'Yaoundé, Mvog-Mbi',
    pickupCity: 'Bafoussam', deliveryCity: 'Yaoundé',
    orderType: 'intercity', serviceSpeed: 'express',
    packageType: 'Colis moyen (5-20kg)', weight: 8,
    status: 'pending', courierName: '—', amount: 7600,
    createdAt: '2024-11-20T09:30:00', updatedAt: '2024-11-20T10:00:00',
    pickupCoords: [5.476, 10.418], deliveryCoords: [3.848, 11.502],
  },
  {
    id: 'MDZ-2024-005', clientName: 'Roger Nkoa', clientPhone: '+237 677 100 005',
    receiverName: 'Bernadette Eto', receiverPhone: '+237 677 200 005',
    pickupAddress: 'Deido, Rue des Manguiers', deliveryAddress: 'Akwa, Boulevard de la Liberté',
    pickupCity: 'Douala', deliveryCity: 'Douala',
    orderType: 'local', serviceSpeed: 'normal',
    packageType: 'Petit colis (< 5kg)', weight: 1,
    status: 'delivered', courierId: '4', courierName: 'Carine Belo',
    amount: 2000, createdAt: '2024-11-19T16:45:00', updatedAt: '2024-11-19T18:30:00',
    pickupCoords: [4.055, 9.695], deliveryCoords: [4.048, 9.692],
  },
  {
    id: 'MDZ-2024-006', clientName: 'Alice Mbah', clientPhone: '+237 677 100 006',
    receiverName: 'Christophe Fon', receiverPhone: '+237 677 200 006',
    pickupAddress: 'Bonaberi, Cité des Palmiers', deliveryAddress: 'Bonanjo, Immeuble Wouri',
    pickupCity: 'Douala', deliveryCity: 'Douala',
    orderType: 'local', serviceSpeed: 'express',
    packageType: 'Fragile', weight: 3,
    status: 'pending', courierName: '—', amount: 4000,
    createdAt: '2024-11-20T16:20:00', updatedAt: '2024-11-20T16:20:00',
    pickupCoords: [4.058, 9.670], deliveryCoords: [4.052, 9.705],
  },
  {
    id: 'MDZ-2024-007', clientName: 'Michel Ayissi', clientPhone: '+237 677 100 007',
    receiverName: 'Pauline Mendo', receiverPhone: '+237 677 200 007',
    pickupAddress: 'Limbe, Down Beach', deliveryAddress: 'Buea, Mountain View',
    pickupCity: 'Limbe', deliveryCity: 'Buea',
    orderType: 'intercity', serviceSpeed: 'normal',
    packageType: 'Document', weight: 0.3,
    status: 'cancelled', courierName: '—', amount: 2000,
    createdAt: '2024-11-19T10:00:00', updatedAt: '2024-11-19T10:30:00',
    pickupCoords: [4.022, 9.195], deliveryCoords: [4.154, 9.241],
  },
  {
    id: 'MDZ-2024-008', clientName: 'Hortense Kotto', clientPhone: '+237 677 100 008',
    receiverName: 'Marcel Ndi', receiverPhone: '+237 677 200 008',
    pickupAddress: 'Yaoundé, Mokolo', deliveryAddress: 'Bafoussam, Marché B',
    pickupCity: 'Yaoundé', deliveryCity: 'Bafoussam',
    orderType: 'intercity', serviceSpeed: 'normal',
    packageType: 'Colis moyen (5-20kg)', weight: 12,
    status: 'pending', courierName: '—', amount: 6400,
    createdAt: '2024-11-20T17:00:00', updatedAt: '2024-11-20T17:00:00',
    pickupCoords: [3.848, 11.502], deliveryCoords: [5.476, 10.418],
  },
]

export const MOCK_COURIERS: Courier[] = [
  { id: '1', name: 'Kevin Fotso', phone: '+237 677 001 001', zone: 'Douala - Akwa', vehicle: 'moto', totalOrders: 342, rating: 4.9, status: 'active', currentLocation: [4.052, 9.700], acceptedOrders: ['MDZ-2024-001'], activeOrderId: 'MDZ-2024-001' },
  { id: '2', name: 'Paul Mvondo', phone: '+237 677 002 002', zone: 'Douala - Bonapriso', vehicle: 'voiture', totalOrders: 215, rating: 4.7, status: 'active', currentLocation: [4.061, 9.715], acceptedOrders: [] },
  { id: '3', name: 'Eric Tambe', phone: '+237 677 003 003', zone: 'Yaoundé Centre', vehicle: 'moto', totalOrders: 189, rating: 4.8, status: 'idle', currentLocation: [3.848, 11.502], acceptedOrders: [] },
  { id: '4', name: 'Carine Belo', phone: '+237 677 004 004', zone: 'Douala - Bassa', vehicle: 'moto', totalOrders: 127, rating: 4.6, status: 'active', currentLocation: [4.042, 9.685], acceptedOrders: [] },
  { id: '5', name: 'Bruno Ngassa', phone: '+237 677 005 005', zone: 'Douala - Deido', vehicle: 'velo', totalOrders: 98, rating: 4.5, status: 'idle', currentLocation: [4.055, 9.695], acceptedOrders: [] },
]

// ---- CALCULATE PRICE ----
export function calculateAmount(orderType: string, serviceSpeed: ServiceSpeed, pickupCity?: string, weight?: number): number {
  if (orderType === 'intercity') {
    // Inter-ville: tarif fixe + poids
    const base = serviceSpeed === 'express' ? 8000 : 5000
    const weightFee = weight && weight > 5 ? Math.ceil(weight - 5) * 200 : 0
    return base + weightFee
  }
  // Local: tarif par ville
  const city = pickupCity || 'default'
  const pricing = CITY_PRICING[city] || CITY_PRICING['default']
  const base = pricing[serviceSpeed]
  const weightFee = weight && weight > 10 ? Math.ceil(weight - 10) * 150 : 0
  return base + weightFee
}

// ---- BUILD WHATSAPP MESSAGE ----
function buildWhatsAppMessage(data: CreateOrderPayload, orderId: string, amount: number): string {
  const type = data.orderType === 'intercity' ? 'Inter-ville' : 'Locale'
  const speed = data.serviceSpeed === 'express' ? '⚡ Express' : '🐢 Normal'
  const from = data.pickupCity ? `${data.pickupAddress} (${data.pickupCity})` : data.pickupAddress
  const to = data.deliveryCity ? `${data.deliveryAddress} (${data.deliveryCity})` : data.deliveryAddress
  return (
    `🚀 *Nouvelle commande My DropZone*\n\n` +
    `📦 *Référence:* ${orderId}\n` +
    `📋 *Type:* ${type} · ${speed}\n` +
    `📦 *Colis:* ${data.packageType}${data.weight ? ` (${data.weight}kg)` : ''}\n` +
    (data.description ? `📝 *Description:* ${data.description}\n` : '') +
    `\n📤 *Expéditeur*\n` +
    `Nom: ${data.clientName}\n` +
    `Tél: ${data.clientPhone}\n` +
    `Adresse: ${from}\n` +
    `\n📥 *Destinataire*\n` +
    `Nom: ${data.receiverName}\n` +
    `Tél: ${data.receiverPhone}\n` +
    `Adresse: ${to}\n` +
    (data.instructions ? `\n⚠️ *Instructions:* ${data.instructions}\n` : '') +
    `\n💰 *Montant estimé:* ${amount.toLocaleString()} FCFA\n` +
    `\nMerci de confirmer cette commande. My DropZone 🇨🇲`
  )
}

const orderService = {
  getOrders: async (params?: { status?: string; page?: number; limit?: number; search?: string }): Promise<PaginatedResponse<Order>> => {
    return await api.get('/orders', { params })
  },

  getPendingOrders: async (): Promise<Order[]> => {
    const res: PaginatedResponse<Order> = await api.get('/orders', { params: { status: 'pending', limit: 50 } })
    return res.data
  },

  getOrder: async (id: string): Promise<Order> => {
    return await api.get(`/orders/${id}`)
  },

  createOrder: async (data: CreateOrderPayload): Promise<CreateOrderResponse> => {
    return await api.post('/orders', data)
  },

  updateStatus: async (id: string, status: OrderStatus): Promise<Order> => {
    return await api.patch(`/orders/${id}/status`, { status })
  },

  acceptOrder: async (orderId: string, courierId: string): Promise<Order> => {
    return await api.patch(`/orders/${orderId}/accept`, { courierId })
  },

  startDelivery: async (orderId: string, courierId: string): Promise<Order> => {
    return await api.patch(`/orders/${orderId}/start`, { courierId })
  },

  assignCourier: async (orderId: string, courierId: string): Promise<Order> => {
    return await api.patch(`/orders/${orderId}/assign`, { courierId })
  },

  getCouriers: async (): Promise<Courier[]> => {
    return await api.get('/couriers')
  },

  getCourier: async (id: string): Promise<Courier> => {
    return await api.get(`/couriers/${id}`)
  },

  createCourier: async (data: Partial<Courier>): Promise<Courier> => {
    return await api.post('/couriers', data)
  },

  calculateAmount,
}

export default orderService
