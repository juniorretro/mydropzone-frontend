import { OrderStatus, OrderType, ServiceSpeed } from '../types'

export const formatCurrency = (amount: number): string =>
  `${amount.toLocaleString('fr-FR')} FCFA`

export const formatDate = (dateStr: string): string => {
  const d = new Date(dateStr)
  return d.toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export const formatDateShort = (dateStr: string): string => {
  const d = new Date(dateStr)
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
}

export const statusLabel: Record<OrderStatus, string> = {
  pending:     'En attente',
  accepted:    'Acceptée',
  in_progress: 'En cours',
  delivered:   'Livrée',
  cancelled:   'Annulée',
}

export const statusColor: Record<OrderStatus, string> = {
  pending:     'badge-pending',
  accepted:    'badge-accepted',
  in_progress: 'badge-in_progress',
  delivered:   'badge-delivered',
  cancelled:   'badge-cancelled',
}

export const orderTypeLabel: Record<OrderType, string> = {
  local:     'Livraison locale',
  intercity: 'Inter-ville',
}

export const serviceSpeedLabel: Record<ServiceSpeed, string> = {
  normal:  '🕒 Normal',
  express: '⚡ Express',
}

export const vehicleLabel: Record<string, string> = {
  moto:    '🏍 Moto',
  voiture: '🚗 Voiture',
  velo:    '🚲 Vélo',
}

export const getInitials = (name: string): string =>
  name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

export const generateOrderId = (): string =>
  'MDZ-' + new Date().getFullYear() + '-' + Date.now().toString().slice(-4).padStart(4, '0')
