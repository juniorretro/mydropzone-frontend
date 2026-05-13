import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { ArrowLeft, MapPin, Phone, Package, User, Truck } from 'lucide-react'
import { AdminLayout } from './Dashboard'
import { StatusBadge } from '../../components/shared/StatusBadge'
import { Button } from '../../components/ui/Button'
import { useOrders } from '../../hooks/useOrders'
import { useDispatch } from 'react-redux'
import { fetchOrder } from '../../store/orderSlice'
import { AppDispatch } from '../../store'
import { OrderStatus } from '../../types'
import { formatCurrency, formatDate, statusLabel, orderTypeLabel } from '../../utils/formatters'

const STATUSES: OrderStatus[] = ['pending', 'accepted', 'in_progress', 'delivered', 'cancelled']

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const { currentOrder, couriers, changeStatus, assignCourierToOrder, loadCouriers } = useOrders()
  const [selectedCourier, setSelectedCourier] = useState('')

  useEffect(() => {
    if (id) dispatch(fetchOrder(id))
    loadCouriers()
  }, [id])

  useEffect(() => {
    if (currentOrder?.courierId) setSelectedCourier(currentOrder.courierId)
  }, [currentOrder])

  if (!currentOrder) return (
    <AdminLayout title="Chargement...">
      <div className="space-y-4">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}</div>
    </AdminLayout>
  )

  const handleStatusChange = async (status: OrderStatus) => {
    try {
      await changeStatus(currentOrder.id, status)
      toast.success(`Statut mis à jour : ${statusLabel[status]}`)
    } catch { toast.error('Erreur lors de la mise à jour') }
  }

  const handleAssign = async () => {
    if (!selectedCourier) { toast.error('Sélectionnez un livreur'); return }
    try {
      await assignCourierToOrder(currentOrder.id, selectedCourier)
      toast.success('Livreur assigné avec succès ✅')
    } catch { toast.error('Erreur lors de l\'assignation') }
  }

  return (
    <AdminLayout title={`Commande ${currentOrder.id}`}>
      {/* Back + header */}
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate('/admin/orders')} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
          <ArrowLeft size={16} /> Retour
        </button>
        <div className="h-4 w-px bg-gray-200 dark:bg-gray-700" />
        <StatusBadge status={currentOrder.status} />
        <div className="ml-auto text-sm text-gray-400">{formatDate(currentOrder.createdAt)}</div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Main info */}
        <div className="lg:col-span-2 space-y-5">
          {/* Addresses */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
            <h3 className="font-display font-bold mb-4 flex items-center gap-2"><MapPin size={16} className="text-brand-orange" />Trajet</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">📤 Expéditeur</div>
                <div className="font-semibold">{currentOrder.clientName}</div>
                <div className="text-sm text-gray-400 flex items-center gap-1 mt-0.5"><Phone size={12} /> {currentOrder.clientPhone}</div>
                <div className="text-sm text-gray-500 mt-1.5">📍 {currentOrder.pickupAddress}</div>
                {currentOrder.pickupCity && <div className="text-sm text-gray-400 mt-0.5">🏙️ {currentOrder.pickupCity}</div>}
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">📥 Destinataire</div>
                <div className="font-semibold">{currentOrder.receiverName}</div>
                <div className="text-sm text-gray-400 flex items-center gap-1 mt-0.5"><Phone size={12} /> {currentOrder.receiverPhone}</div>
                <div className="text-sm text-gray-500 mt-1.5">📍 {currentOrder.deliveryAddress}</div>
                {currentOrder.deliveryCity && <div className="text-sm text-gray-400 mt-0.5">🏙️ {currentOrder.deliveryCity}</div>}
              </div>
            </div>
          </div>

          {/* Package */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
            <h3 className="font-display font-bold mb-4 flex items-center gap-2"><Package size={16} className="text-brand-purple" />Colis</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-gray-400">Type service</span><div className="font-medium mt-0.5">{orderTypeLabel[currentOrder.orderType]}</div></div>
              <div><span className="text-gray-400">Type colis</span><div className="font-medium mt-0.5">{currentOrder.packageType}</div></div>
              {currentOrder.weight && <div><span className="text-gray-400">Poids</span><div className="font-medium mt-0.5">{currentOrder.weight} kg</div></div>}
              <div><span className="text-gray-400">Montant</span><div className="font-bold text-brand-orange mt-0.5">{formatCurrency(currentOrder.amount)}</div></div>
            </div>
            {currentOrder.description && (
              <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 text-sm">
                <span className="text-gray-400">Description :</span> <span>{currentOrder.description}</span>
              </div>
            )}
            {currentOrder.instructions && (
              <div className="mt-2 text-sm">
                <span className="text-gray-400">Instructions :</span> <span>{currentOrder.instructions}</span>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Status changer */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
            <h3 className="font-display font-bold mb-4">Changer le statut</h3>
            <div className="flex flex-col gap-2">
              {STATUSES.map(s => (
                <button
                  key={s}
                  onClick={() => handleStatusChange(s)}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold border transition-all text-left ${
                    currentOrder.status === s
                      ? 'bg-brand-orange/10 border-brand-orange text-brand-orange'
                      : 'border-gray-200 dark:border-gray-700 hover:border-brand-orange hover:text-brand-orange'
                  }`}
                >
                  { { pending: '⏳', accepted: '🏍', in_progress: '🚚', delivered: '✅', cancelled: '❌' }[s] } {statusLabel[s]}
                </button>
              ))}
            </div>
          </div>

          {/* Assign courier */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
            <h3 className="font-display font-bold mb-4 flex items-center gap-2"><Truck size={16} className="text-brand-blue" />Livreur</h3>
            {currentOrder.courierName && currentOrder.courierName !== '—' && (
              <div className="flex items-center gap-2.5 mb-4 bg-gray-50 dark:bg-gray-800 rounded-xl p-3">
                <div className="w-9 h-9 rounded-full bg-grad flex items-center justify-center font-bold text-white text-sm">
                  {currentOrder.courierName.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-sm">{currentOrder.courierName}</div>
                  <div className="text-xs text-emerald-500">● Assigné</div>
                </div>
              </div>
            )}
            <select
              value={selectedCourier}
              onChange={e => setSelectedCourier(e.target.value)}
              className="form-input mb-3"
            >
              <option value="">— Sélectionner un livreur —</option>
              {couriers.map(c => (
                <option key={c.id} value={c.id}>{c.name} · {c.zone}</option>
              ))}
            </select>
            <Button variant="grad" size="sm" fullWidth onClick={handleAssign}>
              Assigner ce livreur
            </Button>
          </div>

          {/* Quick actions */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
            <h3 className="font-display font-bold mb-4">Actions rapides</h3>
            <div className="flex flex-col gap-2">
              <Button variant="outline" size="sm" fullWidth onClick={() => navigate(`/tracking/${currentOrder.id}`)}>
                📍 Voir sur la carte
              </Button>
              <a href={`tel:${currentOrder.clientPhone}`}>
                <Button variant="success" size="sm" fullWidth>
                  📞 Appeler expéditeur
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
