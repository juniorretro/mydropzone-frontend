import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, Package, MapPin, Users, BarChart2, Settings, LogOut, X } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { getInitials } from '../../utils/formatters'

const navItems = [
  { to: '/admin/dashboard', label: 'Vue d\'ensemble', icon: LayoutDashboard, section: 'main' },
  { to: '/admin/orders', label: 'Commandes', icon: Package, section: 'main', badge: 3 },
  { to: '/admin/tracking', label: 'Tracking Live', icon: MapPin, section: 'main' },
  { to: '/admin/couriers', label: 'Livreurs', icon: Users, section: 'gestion' },
  { to: '/admin/analytics', label: 'Analytiques', icon: BarChart2, section: 'gestion' },
  { to: '/admin/settings', label: 'Paramètres', icon: Settings, section: 'system' },
]

interface AdminSidebarProps {
  open: boolean
  onClose: () => void
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ open, onClose }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, user } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const SidebarContent = () => (
    <div className="h-full flex flex-col bg-[#0F1C3F]">
      {/* Brand */}
      <div className="px-5 py-5 border-b border-white/8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-grad flex items-center justify-center font-display font-extrabold text-xs text-white">DZ</div>
          <span className="font-display font-bold text-white text-sm">My <span className="grad-text">DropZone</span></span>
        </Link>
        <button onClick={onClose} className="lg:hidden text-white/40 hover:text-white">
          <X size={18} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {['main', 'gestion', 'system'].map(section => {
          const sectionItems = navItems.filter(i => i.section === section)
          const sectionLabel = { main: 'Principal', gestion: 'Gestion', system: 'Système' }[section]
          return (
            <div key={section}>
              <div className="px-5 py-2 text-[10px] font-bold uppercase tracking-widest text-white/25 mt-3">{sectionLabel}</div>
              {sectionItems.map(item => {
                const Icon = item.icon
                const active = location.pathname === item.to
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-5 py-2.5 text-sm font-medium border-l-[3px] transition-all ${
                      active
                        ? 'border-brand-orange bg-brand-orange/10 text-brand-orange'
                        : 'border-transparent text-white/55 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon size={16} />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="bg-brand-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )
              })}
            </div>
          )
        })}
      </nav>

      {/* User */}
      <div className="px-5 py-4 border-t border-white/8">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-grad flex items-center justify-center font-bold text-white text-sm">
            {user ? getInitials(user.name) : 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white font-semibold text-sm truncate">{user?.name || 'Admin'}</div>
            <div className="text-white/35 text-xs">{user?.role || 'Super Admin'}</div>
          </div>
          <button
            onClick={handleLogout}
            className="text-white/35 hover:text-white transition-colors"
            title="Déconnexion"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:block w-64 fixed top-0 left-0 h-screen z-40 shadow-2xl">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="lg:hidden fixed top-0 left-0 h-screen w-64 z-50 shadow-2xl"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
