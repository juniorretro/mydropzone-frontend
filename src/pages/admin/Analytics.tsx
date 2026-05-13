import React, { useEffect, useRef } from 'react'
import { Chart, registerables } from 'chart.js'
import { AdminLayout } from './Dashboard'
import { StatCard } from '../../components/ui/Card'

Chart.register(...registerables)

export default function Analytics() {
  const barRef = useRef<HTMLCanvasElement>(null)
  const lineRef = useRef<HTMLCanvasElement>(null)
  const doughnutRef = useRef<HTMLCanvasElement>(null)
  const barInstance = useRef<Chart | null>(null)
  const lineInstance = useRef<Chart | null>(null)
  const doughnutInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (!barRef.current || !lineRef.current || !doughnutRef.current) return

    // Bar chart — daily orders
    barInstance.current = new Chart(barRef.current, {
      type: 'bar',
      data: {
        labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
        datasets: [
          { label: 'Livrées', data: [32, 45, 28, 56, 41, 68, 23], backgroundColor: 'rgba(255,122,0,0.7)', borderColor: '#FF7A00', borderWidth: 2, borderRadius: 8 },
          { label: 'En attente', data: [5, 8, 4, 10, 7, 12, 3], backgroundColor: 'rgba(123,44,255,0.5)', borderColor: '#7B2CFF', borderWidth: 2, borderRadius: 8 },
        ],
      },
      options: { responsive: true, plugins: { legend: { position: 'top' } }, scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' } } } },
    })

    // Line chart — revenue
    lineInstance.current = new Chart(lineRef.current, {
      type: 'line',
      data: {
        labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov'],
        datasets: [{
          label: 'Revenus (FCFA)',
          data: [320000, 450000, 380000, 560000, 490000, 680000, 520000, 710000, 630000, 780000, 741000],
          borderColor: '#FF2E93',
          backgroundColor: 'rgba(255,46,147,0.08)',
          borderWidth: 2.5,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#FF2E93',
          pointRadius: 4,
        }],
      },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: false, grid: { color: 'rgba(0,0,0,0.04)' } } } },
    })

    // Doughnut — order types
    doughnutInstance.current = new Chart(doughnutRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Livraison locale', 'Inter-ville', 'Express'],
        datasets: [{ data: [62, 25, 13], backgroundColor: ['#FF7A00', '#7B2CFF', '#FF2E93'], borderWidth: 0, hoverOffset: 6 }],
      },
      options: { responsive: true, plugins: { legend: { position: 'bottom' } }, cutout: '70%' },
    })

    return () => {
      barInstance.current?.destroy()
      lineInstance.current?.destroy()
      doughnutInstance.current?.destroy()
    }
  }, [])

  return (
    <AdminLayout title="Analytiques">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon="📊" value="89%" label="Taux de livraison" change="+3% vs mois dernier" changeType="up" color="rgba(255,122,0,0.1)" />
        <StatCard icon="⏱" value="1h45" label="Délai moyen" change="-12min vs dernier" changeType="up" color="rgba(123,44,255,0.1)" />
        <StatCard icon="⭐" value="4.8" label="Note moyenne" change="Stable" changeType="up" color="rgba(255,176,0,0.1)" />
        <StatCard icon="🔄" value="34%" label="Clients récurrents" change="+5% ce mois" changeType="up" color="rgba(45,107,255,0.1)" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Bar chart */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <h3 className="font-display font-bold mb-4">Commandes par jour (7 derniers jours)</h3>
          <canvas ref={barRef} height="100" />
        </div>

        {/* Doughnut */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <h3 className="font-display font-bold mb-4">Répartition par type</h3>
          <canvas ref={doughnutRef} />
        </div>

        {/* Line chart */}
        <div className="lg:col-span-3 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <h3 className="font-display font-bold mb-4">Évolution des revenus (11 derniers mois)</h3>
          <canvas ref={lineRef} height="60" />
        </div>
      </div>
    </AdminLayout>
  )
}
