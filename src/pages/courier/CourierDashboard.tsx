import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, CheckCircle, Navigation } from 'lucide-react'
import toast from 'react-hot-toast'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Order, Courier, LatLng } from '../../types'
import orderService, { MOCK_COURIERS } from '../../services/orderService'
import trackingService from '../../services/trackingService'
import { Button } from '../../components/ui/Button'
import { StatusBadge } from '../../components/shared/StatusBadge'
import { formatCurrency } from '../../utils/formatters'

// ---- Mini map livraison active ----
function makeIcon(color: string, emoji: string) {
  return L.divIcon({
    html: `<div style="background:${color};width:36px;height:36px;border-radius:50%;border:3px solid white;display:flex;align-items:center;justify-content:center;font-size:16px;box-shadow:0 4px 14px rgba(0,0,0,0.3)">${emoji}</div>`,
    iconSize: [36, 36], iconAnchor: [18, 18], className: '',
  })
}

function DeliveryMap({ origin, destination, courierPos, route }: {
  origin: LatLng; destination: LatLng; courierPos: LatLng; route?: LatLng[]
}) {
  const ref = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markerRef = useRef<L.Marker | null>(null)

  useEffect(() => {
    if (!ref.current || mapRef.current) return
    const map = L.map(ref.current, { zoomControl: false })
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OSM', maxZoom: 19 }).addTo(map)
    mapRef.current = map
    L.marker(origin, { icon: makeIcon('#10B981', '📤') }).addTo(map)
    L.marker(destination, { icon: makeIcon('#FF3B3B', '🏠') }).addTo(map)
    markerRef.current = L.marker(courierPos, { icon: makeIcon('#FF7A00', '🏍') }).addTo(map)
    if (route && route.length > 1) L.polyline(route, { color: '#7B2CFF', weight: 4, opacity: 0.8, dashArray: '8,5' }).addTo(map)
    map.fitBounds([origin, destination, courierPos], { padding: [40, 40] })
    return () => { map.remove(); mapRef.current = null }
  }, [])

  useEffect(() => {
    markerRef.current?.setLatLng(courierPos)
    mapRef.current?.panTo(courierPos, { animate: true, duration: 1 })
  }, [courierPos])

  return <div ref={ref} style={{ height: '260px', width: '100%', borderRadius: '12px', overflow: 'hidden' }} />
}

// ---- Carte colis disponible ----
function AvailableOrderCard({ order, onAccept, accepting }: {
  order: Order; onAccept: (id: string) => void; accepting: boolean
}) {
  return (
    <motion.div layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="font-display font-bold text-xs text-gray-400 mb-1">#{order.id}</div>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              order.serviceSpeed === 'express'
                ? 'bg-orange-100 text-brand-orange dark:bg-orange-900/30'
                : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30'
            }`}>
              {order.serviceSpeed === 'express' ? '⚡ Express' : '🕒 Normal'}
            </span>
            <span className="text-xs text-gray-400">{order.packageType}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="font-display font-extrabold text-xl text-brand-orange">{formatCurrency(order.amount)}</div>
          <div className="text-xs text-gray-400">à gagner</div>
        </div>
      </div>

      <div className="space-y-2.5 mb-4">
        <div className="flex items-start gap-2.5 text-sm">
          <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-semibold">COLLECTE</div>
            <div className="font-medium">{order.pickupAddress}</div>
            {order.pickupCity && <div className="text-xs text-gray-400">{order.pickupCity}</div>}
          </div>
        </div>
        <div className="ml-2.5 border-l-2 border-dashed border-gray-200 dark:border-gray-700 h-3" />
        <div className="flex items-start gap-2.5 text-sm">
          <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <div className="w-2 h-2 rounded-full bg-red-500" />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-semibold">LIVRAISON</div>
            <div className="font-medium">{order.deliveryAddress}</div>
            {order.deliveryCity && <div className="text-xs text-gray-400">{order.deliveryCity}</div>}
          </div>
        </div>
      </div>

      <Button variant="grad" size="sm" fullWidth loading={accepting} icon={<CheckCircle size={15} />} onClick={() => onAccept(order.id)}>
        Accepter ce colis
      </Button>
    </motion.div>
  )
}

// ---- Page principale ----
export default function CourierDashboard() {
  const [courier] = useState<Courier>(MOCK_COURIERS[1]) // Paul Mvondo (demo)
  const [pendingOrders, setPendingOrders] = useState<Order[]>([])
  const [myOrders, setMyOrders] = useState<Order[]>([])
  const [activeOrder, setActiveOrder] = useState<Order | null>(null)
  const [courierPos, setCourierPos] = useState<LatLng>(MOCK_COURIERS[1].currentLocation || [4.048, 9.692])
  const [activeTab, setActiveTab] = useState<'available' | 'mine'>('available')
  const [accepting, setAccepting] = useState<string | null>(null)
  const [trackingRoute, setTrackingRoute] = useState<LatLng[]>([])
  const [eta, setEta] = useState<string>('')
  const unsubRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    orderService.getPendingOrders().then(setPendingOrders)
    return () => { unsubRef.current?.() }
  }, [])

  async function handleAccept(orderId: string) {
    setAccepting(orderId)
    try {
      const updated = await orderService.acceptOrder(orderId, courier.id)
      toast.success(`Colis ${orderId} accepté ! 🎉`)
      setPendingOrders(prev => prev.filter(o => o.id !== orderId))
      setMyOrders(prev => [updated, ...prev])
      setActiveTab('mine')
    } catch { toast.error('Erreur') }
    finally { setAccepting(null) }
  }

  async function handleStartDelivery(order: Order) {
    try {
      const updated = await orderService.startDelivery(order.id, courier.id)
      setMyOrders(prev => prev.map(o => o.id === order.id ? updated : o))
      setActiveOrder(updated)
      toast.success('🗺️ Tracking activé ! Le client peut suivre son colis en temps réel.')
      const info = await trackingService.getTracking(order.id)
      if (info.routePolyline) setTrackingRoute(info.routePolyline)
      if (info.estimatedArrival) setEta(info.estimatedArrival)
      unsubRef.current?.()
      unsubRef.current = trackingService.subscribeToTracking(order.id, pos => setCourierPos(pos))
    } catch { toast.error('Erreur') }
  }

  async function handleDelivered(order: Order) {
    try {
      await orderService.updateStatus(order.id, 'delivered')
      unsubRef.current?.()
      unsubRef.current = null
      setActiveOrder(null)
      setMyOrders(prev => prev.filter(o => o.id !== order.id))
      toast.success('✅ Livraison confirmée ! Merci.')
    } catch { toast.error('Erreur') }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-grad flex items-center justify-center font-bold text-white text-sm">
            {courier.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <div className="font-display font-bold text-sm">{courier.name}</div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-gray-500">En ligne · {courier.zone}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs text-gray-400">Livraisons</div>
            <div className="font-bold text-sm">{courier.totalOrders + myOrders.filter(o => o.status === 'delivered').length}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-400">Note</div>
            <div className="font-bold text-sm text-yellow-500">⭐ {courier.rating}</div>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 pb-8">
        {/* Livraison active */}
        <AnimatePresence>
          {activeOrder && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-5">
              <div className="bg-gradient-to-r from-brand-orange to-brand-pink text-white rounded-2xl p-4 mb-3">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <Navigation size={15} className="animate-pulse" />
                    LIVRAISON EN COURS
                  </div>
                  <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full font-semibold">{activeOrder.id}</span>
                </div>
                {eta && <div className="text-sm text-white/90">⏱ ETA : <strong>{eta}</strong></div>}
              </div>
              <DeliveryMap
                origin={activeOrder.pickupCoords || [4.048, 9.692]}
                destination={activeOrder.deliveryCoords || [4.061, 9.715]}
                courierPos={courierPos}
                route={trackingRoute}
              />
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-4 mt-3">
                <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Destinataire</div>
                <div className="font-semibold">{activeOrder.receiverName}</div>
                <div className="text-sm text-gray-500 mb-3">{activeOrder.deliveryAddress}</div>
                <div className="flex gap-2">
                  <a href={`tel:${activeOrder.receiverPhone}`} className="flex-1">
                    <Button variant="outline" size="sm" fullWidth icon={<Phone size={14} />}>Appeler</Button>
                  </a>
                  <Button variant="success" size="sm" fullWidth icon={<CheckCircle size={14} />} onClick={() => handleDelivered(activeOrder)}>
                    ✅ Livré !
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl mb-4">
          {[
            { key: 'available', label: '📦 Disponibles', count: pendingOrders.length },
            { key: 'mine', label: '✅ Mes colis', count: myOrders.length },
          ].map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key as any)}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === tab.key ? 'bg-white dark:bg-gray-900 shadow-sm' : 'text-gray-500'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                  activeTab === tab.key ? 'bg-brand-orange text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                }`}>{tab.count}</span>
              )}
            </button>
          ))}
        </div>

        {/* Colis disponibles */}
        {activeTab === 'available' && (
          <AnimatePresence mode="popLayout">
            {pendingOrders.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                <div className="text-5xl mb-4">😴</div>
                <div className="font-display font-bold text-lg mb-1">Aucun colis disponible</div>
                <div className="text-gray-400 text-sm">Les nouvelles commandes apparaîtront ici</div>
              </motion.div>
            ) : (
              pendingOrders.map(order => (
                <div key={order.id} className="mb-3">
                  <AvailableOrderCard order={order} onAccept={handleAccept} accepting={accepting === order.id} />
                </div>
              ))
            )}
          </AnimatePresence>
        )}

        {/* Mes colis */}
        {activeTab === 'mine' && (
          <AnimatePresence mode="popLayout">
            {myOrders.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                <div className="text-5xl mb-4">📭</div>
                <div className="font-display font-bold text-lg mb-1">Aucun colis accepté</div>
                <div className="text-gray-400 text-sm">Acceptez des colis dans l'onglet disponibles</div>
              </motion.div>
            ) : (
              myOrders.map(order => (
                <motion.div key={order.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 100 }} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 mb-3"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-display font-bold text-xs text-gray-400">#{order.id}</div>
                      <StatusBadge status={order.status} size="sm" />
                    </div>
                    <div className="font-display font-extrabold text-brand-orange">{formatCurrency(order.amount)}</div>
                  </div>
                  <div className="space-y-1.5 text-sm mb-4">
                    <div className="flex gap-2"><span className="text-gray-400">📤</span><span>{order.pickupAddress}</span></div>
                    <div className="flex gap-2"><span className="text-gray-400">📥</span><span>{order.deliveryAddress}</span></div>
                    <div className="flex gap-2"><span className="text-gray-400">👤</span><span>{order.receiverName} · {order.receiverPhone}</span></div>
                  </div>
                  {order.status === 'accepted' && !activeOrder && (
                    <Button variant="grad" size="sm" fullWidth icon={<Navigation size={14} />} onClick={() => handleStartDelivery(order)}>
                      🚀 Démarrer (active le tracking client)
                    </Button>
                  )}
                  {order.status === 'accepted' && activeOrder && activeOrder.id !== order.id && (
                    <div className="text-xs text-center text-gray-400 py-1">⏳ Terminez d'abord la livraison en cours</div>
                  )}
                  {order.status === 'in_progress' && (
                    <div className="flex gap-2">
                      <a href={`tel:${order.receiverPhone}`} className="flex-1">
                        <Button variant="outline" size="sm" fullWidth icon={<Phone size={14} />}>Appeler</Button>
                      </a>
                      <Button variant="success" size="sm" fullWidth icon={<CheckCircle size={14} />} onClick={() => handleDelivered(order)}>
                        Livré ✅
                      </Button>
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  )
}
