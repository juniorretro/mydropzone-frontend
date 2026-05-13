import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { AdminLayout } from './Dashboard'
import { Table, Pagination } from '../../components/ui/Table'
import { StatusBadge } from '../../components/shared/StatusBadge'
import { useOrders } from '../../hooks/useOrders'
import { Order, OrderStatus } from '../../types'
import { formatCurrency, formatDate, orderTypeLabel } from '../../utils/formatters'

const STATUS_OPTIONS: { value: string; label: string }[] = [
  { value: '', label: 'Tous les statuts' },
  { value: 'pending', label: '⏳ En attente' },
  { value: 'accepted', label: '🏍 Acceptée' },
  { value: 'in_progress', label: '🚚 En cours' },
  { value: 'delivered', label: '✅ Livrée' },
  { value: 'cancelled', label: '❌ Annulée' },
]

export default function Orders() {
  const navigate = useNavigate()
  const {
    orders, loading, totalCount, currentPage, totalPages,
    filterStatus, searchQuery,
    loadOrders, filterByStatus, search, goToPage,
  } = useOrders()

  useEffect(() => {
    loadOrders({ status: filterStatus || undefined, page: currentPage, search: searchQuery || undefined })
  }, [filterStatus, currentPage, searchQuery])

  const columns = [
    { key: 'id', header: 'ID', render: (o: Order) => <span className="font-display font-bold text-sm text-brand-orange">{o.id}</span> },
    { key: 'clientName', header: 'Expéditeur', render: (o: Order) => (
      <div>
        <div className="font-medium">{o.clientName}</div>
        <div className="text-xs text-gray-400">{o.clientPhone}</div>
      </div>
    )},
    { key: 'receiverName', header: 'Destinataire', render: (o: Order) => (
      <div>
        <div className="font-medium">{o.receiverName}</div>
        <div className="text-xs text-gray-400">{o.receiverPhone}</div>
      </div>
    )},
    { key: 'route', header: 'Trajet', render: (o: Order) => (
      <span className="text-sm">{o.pickupAddress.split(',')[0]} → {o.deliveryAddress.split(',')[0]}</span>
    )},
    { key: 'orderType', header: 'Type', render: (o: Order) => (
      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${o.orderType === 'intercity' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'}`}>
        {o.orderType === 'intercity' ? 'Inter-ville' : 'Local'}
      </span>
    )},
    { key: 'courierName', header: 'Livreur', render: (o: Order) => (
      <span className={o.courierName && o.courierName !== '—' ? 'font-medium' : 'text-gray-300'}>{o.courierName || '—'}</span>
    )},
    { key: 'status', header: 'Statut', render: (o: Order) => <StatusBadge status={o.status} size="sm" /> },
    { key: 'amount', header: 'Montant', render: (o: Order) => <span className="font-bold text-brand-orange">{formatCurrency(o.amount)}</span> },
    { key: 'createdAt', header: 'Date', render: (o: Order) => <span className="text-xs text-gray-400">{formatDate(o.createdAt)}</span> },
  ]

  return (
    <AdminLayout title="Commandes">
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        {/* Filters */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex-wrap gap-3">
          <h2 className="font-display font-bold">Toutes les commandes</h2>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={e => search(e.target.value)}
                className="pl-8 pr-4 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 w-48 focus:outline-none focus:border-brand-orange"
              />
            </div>
            <select
              value={filterStatus}
              onChange={e => filterByStatus(e.target.value)}
              className="py-2 px-3 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-brand-orange"
            >
              {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <Table
          columns={columns}
          data={orders}
          loading={loading}
          onRowClick={o => navigate(`/admin/orders/${o.id}`)}
          emptyMessage="Aucune commande trouvée"
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages || 1}
          totalCount={totalCount}
          pageSize={10}
          onPageChange={goToPage}
        />
      </div>
    </AdminLayout>
  )
}
