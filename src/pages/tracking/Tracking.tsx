import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Phone, Clock, MapPin, Package } from 'lucide-react'
import { AppDispatch, RootState } from '../../store'
import { fetchTracking, updateCourierPosition, clearTracking } from '../../store/trackingSlice'
import { MapComponent } from '../../components/shared/MapComponent'
import { StatusBadge } from '../../components/shared/StatusBadge'
import { Button } from '../../components/ui/Button'
import { formatDate } from '../../utils/formatters'
import trackingService from '../../services/trackingService'

const TIMELINE_STEPS = [
  { key: 'pending',     label: 'Commande reçue',  icon: '📋' },
  { key: 'accepted',    label: 'Livreur assigné', icon: '🏍' },
  { key: 'in_progress', label: 'En transit',      icon: '🚀' },
  { key: 'delivered',   label: 'Livré',            icon: '✅' },
]

const STATUS_STEP_INDEX: Record<string, number> = {
  pending:     0,
  accepted:    1,
  in_progress: 2,
  delivered:   3,
  cancelled:   0,
}

export default function Tracking() {
  const { orderId: paramId } = useParams<{ orderId: string }>()
  const dispatch = useDispatch<AppDispatch>()
  const { tracking, loading, error } = useSelector((s: RootState) => s.tracking)
  const [inputId, setInputId] = useState(paramId || '')
  const [searched, setSearched] = useState(false)

  useEffect(() => {
    if (paramId) {
      setInputId(paramId)
      handleSearch(paramId)
    }
    return () => { dispatch(clearTracking()) }
  }, [paramId])

  useEffect(() => {
    if (!tracking || tracking.status !== 'in_progress') return
    const unsubscribe = trackingService.subscribeToTracking(
      tracking.orderId,
      (pos) => dispatch(updateCourierPosition(pos))
    )
    return unsubscribe
  }, [tracking?.orderId, tracking?.status])

  const handleSearch = (id?: string) => {
    const searchId = id || inputId.trim()
    if (!searchId) return
    setSearched(true)
    dispatch(fetchTracking(searchId))
  }

  const currentStep = tracking ? STATUS_STEP_INDEX[tracking.status] ?? 0 : 0

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-block bg-gradient-to-r from-orange-50 to-purple-50 dark:from-orange-900/20 dark:to-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-full px-4 py-1.5 text-brand-purple text-sm font-semibold mb-3">
            📍 Suivi de colis
          </div>
          <h1 className="font-display text-4xl font-extrabold mb-2">
            Tracking <span className="grad-text">temps réel</span>
          </h1>
          <p className="text-gray-500">Entrez votre numéro de commande pour suivre votre colis</p>
        </div>

        {/* Search bar */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 mb-6 flex gap-3">
          <input
            type="text"
            value={inputId}
            onChange={e => setInputId(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            placeholder="Ex: MDZ-2024-001"
            className="form-input flex-1"
          />
          <Button variant="grad" icon={<Search size={16} />} onClick={() => handleSearch()} loading={loading}>
            Rechercher
          </Button>
        </div>

        {loading && (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-24 w-full rounded-2xl" />)}
          </div>
        )}

        {error && searched && !loading && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-2xl p-8 text-center">
            <div className="text-4xl mb-3">😕</div>
            <h3 className="font-display font-bold text-lg mb-1">Commande introuvable</h3>
            <p className="text-gray-500 text-sm">Vérifiez le numéro et réessayez. Ex: MDZ-2024-001</p>
          </div>
        )}

        {!searched && !loading && !tracking && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="font-display font-bold text-xl mb-2">Entrez votre numéro de commande</h3>
            <p className="text-gray-400 text-sm">Essayez: MDZ-2024-001</p>
          </div>
        )}

        <AnimatePresence>
          {tracking && !loading && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {/* Status header */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 mb-4 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <div className="text-xs text-gray-400 mb-1">Numéro de commande</div>
                  <div className="font-display text-xl font-extrabold">{tracking.orderId}</div>
                </div>
                <StatusBadge status={tracking.status} />
              </div>

              {/* Timeline */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 mb-4">
                <div className="flex items-start gap-0">
                  {TIMELINE_STEPS.map((step, i) => (
                    <React.Fragment key={i}>
                      <div className="flex flex-col items-center gap-2 flex-shrink-0">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-base font-bold border-2 transition-all ${
                          i < currentStep
                            ? 'bg-grad border-transparent text-white'
                            : i === currentStep
                            ? 'border-brand-orange text-brand-orange animate-pulse'
                            : 'border-gray-200 dark:border-gray-700 text-gray-300'
                        }`}>
                          {i < currentStep ? '✓' : step.icon}
                        </div>
                        <div className={`text-xs font-medium text-center max-w-[72px] ${i <= currentStep ? 'text-gray-700 dark:text-gray-200' : 'text-gray-300 dark:text-gray-600'}`}>
                          {step.label}
                        </div>
                      </div>
                      {i < TIMELINE_STEPS.length - 1 && (
                        <div className={`flex-1 h-0.5 mt-5 mx-1 transition-all ${i < currentStep ? 'bg-grad' : 'bg-gray-200 dark:bg-gray-700'}`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {tracking.events.length > 0 && (
                  <div className="mt-6 border-t border-gray-100 dark:border-gray-800 pt-4">
                    <div className="space-y-3">
                      {tracking.events.map(event => (
                        <div key={event.id} className="flex gap-3 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-1.5 flex-shrink-0" />
                          <div className="flex-1">
                            <span className="text-gray-700 dark:text-gray-200">{event.message}</span>
                            {event.location && <span className="text-gray-400 ml-2">· {event.location}</span>}
                          </div>
                          <div className="text-gray-400 whitespace-nowrap text-xs">{formatDate(event.timestamp)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Info + Map */}
              <div className="grid md:grid-cols-5 gap-4">
                <div className="md:col-span-2 space-y-4">
                  <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
                    <h4 className="font-display font-bold mb-4 flex items-center gap-2">
                      <Package size={16} className="text-brand-orange" /> Informations
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400 flex items-center gap-1.5"><MapPin size={13} />De</span>
                        <span className="font-medium text-right max-w-[160px]">Point de collecte</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400 flex items-center gap-1.5"><MapPin size={13} />Vers</span>
                        <span className="font-medium text-right max-w-[160px]">Destination</span>
                      </div>
                      {tracking.estimatedArrival && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400 flex items-center gap-1.5"><Clock size={13} />ETA</span>
                          <span className="font-semibold text-emerald-500">~{tracking.estimatedArrival}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {tracking.courier && (
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
                      <h4 className="font-display font-bold mb-4">Livreur assigné</h4>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full bg-grad flex items-center justify-center font-bold text-white">
                          {tracking.courier.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-semibold">{tracking.courier.name}</div>
                          <div className="text-yellow-500 text-sm">⭐ {tracking.courier.rating} · {tracking.courier.totalOrders} livraisons</div>
                        </div>
                      </div>
                      <a href={`tel:${tracking.courier.phone}`}>
                        <Button variant="success" size="sm" fullWidth icon={<Phone size={14} />}>
                          Appeler le livreur
                        </Button>
                      </a>
                    </div>
                  )}

                  {tracking.status === 'in_progress' && (
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-3 text-center">
                      <div className="text-emerald-700 dark:text-emerald-300 text-sm font-semibold">
                        🔴 Tracking en direct
                      </div>
                      <div className="text-emerald-600 text-xs mt-1">Position mise à jour en temps réel</div>
                    </div>
                  )}
                </div>

                <div className="md:col-span-3 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                  <MapComponent
                    origin={tracking.origin}
                    destination={tracking.destination}
                    courierPosition={tracking.courierPosition}
                    routePolyline={tracking.routePolyline}
                    height="420px"
                  />
                  <div className="px-4 py-2.5 flex gap-4 text-xs text-gray-400 border-t border-gray-100 dark:border-gray-800">
                    <span>📤 Collecte</span>
                    <span>🏠 Destination</span>
                    {tracking.status === 'in_progress' && <span className="text-brand-orange animate-pulse">🔴 Livreur live</span>}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
