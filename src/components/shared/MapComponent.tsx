import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { LatLng } from '../../types'

interface MapComponentProps {
  origin: LatLng
  destination: LatLng
  courierPosition?: LatLng
  routePolyline?: LatLng[]
  height?: string
  zoom?: number
}

function makeMarkerIcon(color: string, emoji: string) {
  return L.divIcon({
    html: `<div style="background:${color};width:38px;height:38px;border-radius:50%;border:3px solid white;display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 4px 16px rgba(0,0,0,0.25);">${emoji}</div>`,
    iconSize: [38, 38], iconAnchor: [19, 19], popupAnchor: [0, -22], className: '',
  })
}

export const MapComponent: React.FC<MapComponentProps> = ({
  origin, destination, courierPosition, routePolyline, height = '420px', zoom = 13,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const courierMarkerRef = useRef<L.Marker | null>(null)
  const routeLayerRef = useRef<L.Polyline | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return
    const map = L.map(containerRef.current, { zoomControl: true, attributionControl: true })
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a>', maxZoom: 19,
    }).addTo(map)
    mapRef.current = map

    L.marker(origin, { icon: makeMarkerIcon('#10B981', '📤') })
      .addTo(map).bindPopup('<strong>📤 Point de collecte</strong>')
    L.marker(destination, { icon: makeMarkerIcon('#FF3B3B', '🏠') })
      .addTo(map).bindPopup('<strong>🏠 Destination</strong>')

    // Route polyline (si disponible) ou ligne simple
    if (routePolyline && routePolyline.length > 1) {
      routeLayerRef.current = L.polyline(routePolyline, {
        color: '#7B2CFF', weight: 4, opacity: 0.75, dashArray: '8, 5',
      }).addTo(map)
    } else {
      L.polyline([origin, destination], {
        color: '#7B2CFF', weight: 3, opacity: 0.4, dashArray: '10, 6',
      }).addTo(map)
    }

    if (courierPosition) {
      courierMarkerRef.current = L.marker(courierPosition, {
        icon: makeMarkerIcon('#FF7A00', '🏍'),
      }).addTo(map).bindPopup('<strong>🏍 Livreur · En route</strong>')
    }

    map.fitBounds([origin, destination], { padding: [60, 60] })

    return () => { map.remove(); mapRef.current = null; courierMarkerRef.current = null }
  }, [])

  // Mise à jour position livreur (live)
  useEffect(() => {
    if (!mapRef.current || !courierPosition) return
    if (courierMarkerRef.current) {
      courierMarkerRef.current.setLatLng(courierPosition)
    } else {
      courierMarkerRef.current = L.marker(courierPosition, {
        icon: makeMarkerIcon('#FF7A00', '🏍'),
      }).addTo(mapRef.current).bindPopup('<strong>🏍 Livreur · En route</strong>')
    }
  }, [courierPosition])

  return <div ref={containerRef} style={{ height, width: '100%' }} />
}

// Admin map (plusieurs livreurs)
interface AdminMapProps {
  couriers: Array<{ id: string; name: string; position: LatLng; status: string }>
  orders?: Array<{ id: string; origin: LatLng; destination: LatLng }>
  height?: string
}

export const AdminMap: React.FC<AdminMapProps> = ({ couriers, orders = [], height = '500px' }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return
    const map = L.map(containerRef.current).setView([4.05, 9.7], 12)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
    }).addTo(map)
    mapRef.current = map

    // Tracer les itinéraires actifs
    orders.forEach(o => {
      L.polyline([o.origin, o.destination], {
        color: '#7B2CFF', weight: 2, opacity: 0.4, dashArray: '6,4',
      }).addTo(map)
      L.marker(o.origin, { icon: L.divIcon({ html: `<div style="background:#10B981;width:10px;height:10px;border-radius:50%;border:2px solid white"></div>`, iconSize: [10,10], className: '' }) }).addTo(map)
      L.marker(o.destination, { icon: L.divIcon({ html: `<div style="background:#FF3B3B;width:10px;height:10px;border-radius:50%;border:2px solid white"></div>`, iconSize: [10,10], className: '' }) }).addTo(map)
    })

    couriers.forEach(c => {
      const color = c.status === 'active' ? '#FF7A00' : '#9CA3AF'
      L.marker(c.position, { icon: L.divIcon({
        html: `<div style="background:${color};width:36px;height:36px;border-radius:50%;border:3px solid white;display:flex;align-items:center;justify-content:center;font-size:16px;box-shadow:0 3px 12px rgba(0,0,0,0.25)">🏍</div>`,
        iconSize: [36,36], iconAnchor: [18,18], className: '',
      }) }).addTo(map)
        .bindPopup(`<div style="font-family:DM Sans,sans-serif"><strong>${c.name}</strong><br/><span style="color:${color}">${c.status === 'active' ? '● Actif' : '○ Libre'}</span></div>`)
    })

    return () => { map.remove(); mapRef.current = null }
  }, [couriers, orders])

  return <div ref={containerRef} style={{ height, width: '100%' }} />
}
