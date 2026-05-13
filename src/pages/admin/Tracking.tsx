import React, { useEffect } from 'react'
import { AdminLayout } from './Dashboard'
import { AdminMap } from '../../components/shared/MapComponent'
import { useOrders } from '../../hooks/useOrders'
import { StatusBadge } from '../../components/shared/StatusBadge'
import { getInitials } from '../../utils/formatters'

export default function AdminTracking() {
  const { couriers, orders, loadCouriers, loadOrders } = useOrders()

  useEffect(() => {
    loadCouriers()
    loadOrders({ status: 'in_progress' })
  }, [])

  const mapCouriers = couriers
    .filter(c => c.currentLocation)
    .map(c => ({ id: c.id, name: c.name, position: c.currentLocation!, status: c.status }))

  return (
    <AdminLayout title="Tracking Live">
      <div className="grid lg:grid-cols-4 gap-5">
        {/* Map */}
        <div className="lg:col-span-3 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <h2 className="font-display font-bold">Carte en temps réel</h2>
            <div className="flex items-center gap-1.5 text-sm text-emerald-500 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {couriers.filter(c => c.status === 'active').length} livreurs actifs
            </div>
          </div>
          <AdminMap couriers={mapCouriers} height="500px" />
        </div>

        {/* Active deliveries list */}
        <div className="space-y-3">
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4">
            <h3 className="font-display font-bold mb-3 text-sm">Livreurs actifs</h3>
            <div className="space-y-3">
              {couriers.map(c => (
                <div key={c.id} className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-grad flex items-center justify-center font-bold text-white text-xs">
                    {getInitials(c.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{c.name}</div>
                    <div className="text-xs text-gray-400 truncate">{c.zone}</div>
                  </div>
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${c.status === 'active' ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4">
            <h3 className="font-display font-bold mb-3 text-sm">En cours ({orders.length})</h3>
            <div className="space-y-2">
              {orders.slice(0, 5).map(o => (
                <div key={o.id} className="p-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-display font-bold text-brand-orange">{o.id}</span>
                    <StatusBadge status={o.status} size="sm" />
                  </div>
                  <div className="text-xs text-gray-500 truncate">{o.pickupAddress.split(',')[0]} → {o.deliveryAddress.split(',')[0]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
