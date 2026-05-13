import React from 'react'
import { OrderStatus } from '../../types'

const CONFIG: Record<OrderStatus, { label: string; class: string }> = {
  pending:     { label: 'En attente',  class: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300' },
  accepted:    { label: 'Acceptée',    class: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' },
  in_progress: { label: 'En cours',    class: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' },
  delivered:   { label: 'Livrée',      class: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' },
  cancelled:   { label: 'Annulée',     class: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' },
}

interface Props {
  status: OrderStatus
  size?: 'sm' | 'md'
}

export const StatusBadge: React.FC<Props> = ({ status, size = 'md' }) => {
  const cfg = CONFIG[status] || CONFIG.pending
  return (
    <span className={`inline-flex items-center font-semibold rounded-full ${cfg.class} ${
      size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1'
    }`}>
      {cfg.label}
    </span>
  )
}
