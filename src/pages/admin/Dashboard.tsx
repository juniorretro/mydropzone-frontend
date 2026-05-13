import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, Bell, Plus } from 'lucide-react'
import { AdminSidebar } from '../../components/layout/AdminSidebar'
import { StatCard } from '../../components/ui/Card'
import { Table } from '../../components/ui/Table'
import { StatusBadge } from '../../components/shared/StatusBadge'
import { Button } from '../../components/ui/Button'
import { useOrders } from '../../hooks/useOrders'
import { Order } from '../../types'
import { formatCurrency, formatDate, orderTypeLabel } from '../../utils/formatters'

// ---- Admin Layout Shell ----
export const AdminLayout: React.FC<{ children: React.ReactNode; title: string }> = ({ children, title }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-9 h-9 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center"
            >
              <Menu size={17} />
            </button>
            <h1 className="font-display font-bold text-lg">{title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center relative">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-red rounded-full" />
            </button>
            <Button variant="grad" size="sm" icon={<Plus size={14} />} onClick={() => navigate('/commander')}>
              Nouvelle commande
            </Button>
          </div>
        </header>
        {/* Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}

// ---- Dashboard Page ----
export default function Dashboard() {
  const navigate = useNavigate()
  const { loadOrders, loadCouriers, orders, loading } = useOrders()

  useEffect(() => {
    loadOrders({ page: 1 })
    loadCouriers()
  }, [])

  const pending = orders.filter(o => o.status === 'pending').length
  const inProgress = orders.filter(o => o.status === 'in_progress').length
  const delivered = orders.filter(o => o.status === 'delivered').length

  const recentColumns = [
    { key: 'id', header: 'ID', render: (o: Order) => <span className="font-display font-bold text-sm">{o.id}</span> },
    { key: 'clientName', header: 'Client' },
    { key: 'type', header: 'Type', render: (o: Order) => (
      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${o.orderType === 'intercity' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'}`}>
        {orderTypeLabel[o.orderType]}
      </span>
    )},
    { key: 'status', header: 'Statut', render: (o: Order) => <StatusBadge status={o.status} size="sm" /> },
    { key: 'amount', header: 'Montant', render: (o: Order) => <span className="font-semibold text-brand-orange">{formatCurrency(o.amount)}</span> },
    { key: 'createdAt', header: 'Date', render: (o: Order) => <span className="text-gray-400 text-xs">{formatDate(o.createdAt)}</span> },
  ]

  return (
    <AdminLayout title="Vue d'ensemble">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
          <StatCard icon="📦" value={orders.length || 247} label="Total commandes" change="+12% ce mois" changeType="up" color="rgba(255,122,0,0.1)" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <StatCard icon="🚚" value={inProgress || 23} label="En cours" change="5 nouvelles" changeType="up" color="rgba(45,107,255,0.1)" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <StatCard icon="✅" value={delivered || 198} label="Livrées" change="98% réussite" changeType="up" color="rgba(16,185,129,0.1)" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <StatCard icon="💰" value="741K FCFA" label="Rev. mensuel" change="+8% vs mois dernier" changeType="up" color="rgba(255,176,0,0.1)" />
        </motion.div>
      </div>

      {/* Recent orders table */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <h2 className="font-display font-bold">Commandes récentes</h2>
          <Button variant="dark" size="sm" onClick={() => navigate('/admin/orders')}>Voir tout →</Button>
        </div>
        <Table
          columns={recentColumns}
          data={orders.slice(0, 5)}
          loading={loading}
          onRowClick={(o) => navigate(`/admin/orders/${o.id}`)}
          emptyMessage="Aucune commande récente"
        />
      </div>
    </AdminLayout>
  )
}
