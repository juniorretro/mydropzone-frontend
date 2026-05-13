import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import { store } from './store'
import { PrivateRoute } from './components/shared/PrivateRoute'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'

// Public pages
import Home from './pages/public/Home'
import Order from './pages/public/Order'
import Pricing from './pages/public/Pricing'
import Entreprises from './pages/public/Entreprises'
import HowItWorks from './pages/public/HowItWorks'
import About from './pages/public/About'
import Contact from './pages/public/Contact'
import Tracking from './pages/tracking/Tracking'

// Courier page
import CourierDashboard from './pages/courier/CourierDashboard'

// Admin pages
import AdminLogin from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import Orders from './pages/admin/Orders'
import OrderDetail from './pages/admin/OrderDetail'
import Couriers from './pages/admin/Couriers'
import Analytics from './pages/admin/Analytics'
import AdminTracking from './pages/admin/Tracking'
import Settings from './pages/admin/Settings'

const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <Navbar />
    <div className="pt-16">{children}</div>
    <Footer />
  </>
)

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3500,
            style: { fontFamily: 'DM Sans, sans-serif', fontSize: '14px' },
            success: { iconTheme: { primary: '#10B981', secondary: '#fff' } },
            error: { iconTheme: { primary: '#FF3B3B', secondary: '#fff' } },
          }}
        />
        <Routes>
          {/* ── Public ── */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/commander" element={<PublicLayout><Order /></PublicLayout>} />
          <Route path="/tarifs" element={<PublicLayout><Pricing /></PublicLayout>} />
          <Route path="/entreprises" element={<PublicLayout><Entreprises /></PublicLayout>} />
          <Route path="/comment-ca-marche" element={<PublicLayout><HowItWorks /></PublicLayout>} />
          <Route path="/a-propos" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
          <Route path="/tracking" element={<PublicLayout><Tracking /></PublicLayout>} />
          <Route path="/tracking/:orderId" element={<PublicLayout><Tracking /></PublicLayout>} />

          {/* ── Livreur (démo — en prod: PrivateRoute avec role=courier) ── */}
          <Route path="/livreur" element={<CourierDashboard />} />

          {/* ── Admin login ── */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

          {/* ── Admin protégé ── */}
          <Route element={<PrivateRoute />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/orders" element={<Orders />} />
            <Route path="/admin/orders/:id" element={<OrderDetail />} />
            <Route path="/admin/tracking" element={<AdminTracking />} />
            <Route path="/admin/couriers" element={<Couriers />} />
            <Route path="/admin/analytics" element={<Analytics />} />
            <Route path="/admin/settings" element={<Settings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}
