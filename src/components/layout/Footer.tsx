import React from 'react'
import { Link } from 'react-router-dom'

const links = {
  services: [
    { label: 'Livraison locale', to: '/commander' },
    { label: 'Inter-villes', to: '/commander' },
    { label: 'Entreprises', to: '/entreprises' },
    { label: 'Tarifs', to: '/tarifs' },
  ],
  info: [
    { label: 'Comment ça marche', to: '/comment-ca-marche' },
    { label: 'À propos', to: '/a-propos' },
    { label: 'Contact', to: '/contact' },
    { label: 'Admin', to: '/admin/login' },
  ],
}

export const Footer: React.FC = () => (
  <footer className="bg-[#0F1C3F] text-white">
    <div className="max-w-7xl mx-auto px-6 pt-14 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
        {/* Brand */}
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-grad flex items-center justify-center font-display font-extrabold text-sm">DZ</div>
            <span className="font-display font-extrabold text-lg">
              My <span className="grad-text">DropZone</span>
            </span>
          </Link>
          <p className="text-sm text-white/50 leading-relaxed max-w-xs">
            La plateforme de livraison express au Cameroun. Rapide, fiable et sécurisée.
          </p>
          <div className="flex gap-2 mt-5">
            {['📘', '📸', '💬', '🐦'].map((icon, i) => (
              <div key={i} className="w-9 h-9 rounded-xl bg-white/8 hover:bg-white/15 flex items-center justify-center cursor-pointer transition-colors text-base">
                {icon}
              </div>
            ))}
          </div>
        </div>
        {/* Services */}
        <div>
          <h4 className="font-display font-bold text-sm mb-4">Services</h4>
          <ul className="space-y-2.5">
            {links.services.map(l => (
              <li key={l.label}>
                <Link to={l.to} className="text-sm text-white/45 hover:text-brand-orange transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        {/* Info */}
        <div>
          <h4 className="font-display font-bold text-sm mb-4">Informations</h4>
          <ul className="space-y-2.5">
            {links.info.map(l => (
              <li key={l.label}>
                <Link to={l.to} className="text-sm text-white/45 hover:text-brand-orange transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1.5 text-sm text-white/45">
            <div>📞 +237 6XX XXX XXX</div>
            <div>✉️ contact@mydropzone.cm</div>
            <div>📍 Douala, Cameroun 🇨🇲</div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
        <span>© {new Date().getFullYear()} My DropZone. Tous droits réservés.</span>
        <span>Fait avec ❤️ au Cameroun 🇨🇲</span>
      </div>
    </div>
  </footer>
)
