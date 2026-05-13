import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Zap, Clock } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { useNavigate } from 'react-router-dom'

const CITY_PLANS = [
  {
    city: 'Douala',
    emoji: '🌊',
    desc: 'Toutes zones de Douala',
    plans: [
      { speed: 'Normal', icon: Clock, price: 2000, delay: 'Dans la journée', features: ['Livraison J+0', 'Suivi en ligne', 'Notification SMS', 'Assurance de base'] },
      { speed: 'Express', icon: Zap, price: 4000, delay: 'En moins de 2h', popular: true, features: ['Livraison < 2h', 'Tracking temps réel', 'Livreur dédié', 'Priorité absolue', 'Support WhatsApp'] },
    ],
  },
  {
    city: 'Yaoundé',
    emoji: '🏛️',
    desc: 'Toutes zones de Yaoundé',
    plans: [
      { speed: 'Normal', icon: Clock, price: 1500, delay: 'Dans la journée', features: ['Livraison J+0', 'Suivi en ligne', 'Notification SMS', 'Assurance de base'] },
      { speed: 'Express', icon: Zap, price: 3000, delay: 'En moins de 2h', popular: true, features: ['Livraison < 2h', 'Tracking temps réel', 'Livreur dédié', 'Priorité absolue', 'Support WhatsApp'] },
    ],
  },
]

const INTERCITY_PLANS = [
  { label: 'Standard', desc: 'Inter-ville J+1', price: 5000, features: ['Livraison J+1', 'Emballage sécurisé', 'Suivi en ligne', 'Assurance incluse'] },
  { label: 'Express', desc: 'Inter-ville J+0', price: 8000, popular: true, features: ['Livraison same-day', 'Coursier dédié', 'Tracking live', 'SMS client', 'Assurance premium'] },
]

export default function Pricing() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<'local' | 'intercity'>('local')

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-block bg-gradient-to-r from-orange-50 to-purple-50 dark:from-orange-900/20 dark:to-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-full px-4 py-1.5 text-brand-purple text-sm font-semibold mb-3">💰 Tarifs transparents</div>
          <h1 className="font-display text-4xl font-extrabold mb-3">Des prix <span className="grad-text">clairs et fixes</span></h1>
          <p className="text-gray-500 max-w-xl mx-auto">Pas de frais cachés. Le prix affiché est le prix final — adapté à votre ville.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl mb-8 max-w-xs mx-auto">
          <button onClick={() => setTab('local')} className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${tab === 'local' ? 'bg-white dark:bg-gray-900 shadow-sm' : 'text-gray-500'}`}>
            🏙️ Local
          </button>
          <button onClick={() => setTab('intercity')} className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${tab === 'intercity' ? 'bg-white dark:bg-gray-900 shadow-sm' : 'text-gray-500'}`}>
            🚚 Inter-ville
          </button>
        </div>

        {/* Local plans by city */}
        {tab === 'local' && (
          <div className="space-y-10">
            {CITY_PLANS.map(city => (
              <motion.div key={city.city} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="text-center mb-5">
                  <h2 className="font-display font-bold text-2xl">{city.emoji} {city.city}</h2>
                  <p className="text-gray-400 text-sm">{city.desc}</p>
                </div>
                <div className="grid md:grid-cols-2 gap-5 max-w-2xl mx-auto">
                  {city.plans.map(plan => (
                    <div key={plan.speed} className={`bg-white dark:bg-gray-900 rounded-2xl border-2 p-6 relative ${plan.popular ? 'border-brand-orange shadow-lg' : 'border-gray-100 dark:border-gray-800'}`}>
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-grad text-white text-xs font-bold px-3 py-1 rounded-full">⚡ Populaire</div>
                      )}
                      <div className="flex items-center gap-2 mb-4">
                        <plan.icon size={18} className={plan.popular ? 'text-brand-orange' : 'text-brand-blue'} />
                        <span className="font-display font-bold text-lg">{plan.speed}</span>
                      </div>
                      <div className="mb-1">
                        <span className="font-display text-3xl font-extrabold">{plan.price.toLocaleString()}</span>
                        <span className="text-gray-400 ml-1 text-sm">FCFA</span>
                      </div>
                      <div className="text-xs text-gray-400 mb-5">🕒 {plan.delay}</div>
                      <ul className="space-y-2 mb-6">
                        {plan.features.map(f => (
                          <li key={f} className="flex items-center gap-2 text-sm">
                            <Check size={14} className="text-emerald-500 flex-shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <Button variant={plan.popular ? 'grad' : 'outline'} size="sm" fullWidth onClick={() => navigate('/commander')}>
                        Commander →
                      </Button>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
            <p className="text-center text-xs text-gray-400 mt-2">
              * Autres villes (Bafoussam, Buea, Limbe, Bamenda) : 1 500 FCFA Normal / 3 000 FCFA Express
            </p>
          </div>
        )}

        {/* Inter-city plans */}
        {tab === 'intercity' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="grid md:grid-cols-2 gap-5 max-w-2xl mx-auto">
              {INTERCITY_PLANS.map(plan => (
                <div key={plan.label} className={`bg-white dark:bg-gray-900 rounded-2xl border-2 p-6 relative ${plan.popular ? 'border-brand-orange shadow-lg' : 'border-gray-100 dark:border-gray-800'}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-grad text-white text-xs font-bold px-3 py-1 rounded-full">⚡ Populaire</div>
                  )}
                  <div className="font-display font-bold text-xl mb-1">{plan.label}</div>
                  <div className="text-gray-400 text-sm mb-4">{plan.desc}</div>
                  <div className="mb-5">
                    <span className="font-display text-3xl font-extrabold">{plan.price.toLocaleString()}</span>
                    <span className="text-gray-400 ml-1 text-sm">FCFA</span>
                    <div className="text-xs text-gray-400 mt-1">+ 200 FCFA/kg au-delà de 5 kg</div>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <Check size={14} className="text-emerald-500 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button variant={plan.popular ? 'grad' : 'outline'} size="sm" fullWidth onClick={() => navigate('/commander')}>
                    Commander →
                  </Button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* FAQ */}
        <div className="mt-16 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-8 max-w-2xl mx-auto">
          <h2 className="font-display font-bold text-xl mb-6 text-center">Questions fréquentes</h2>
          {[
            { q: 'Comment est calculé le prix ?', a: 'Le prix dépend de votre ville, du type (local ou inter-ville) et de la vitesse choisie (Normal ou Express). Affiché avant confirmation.' },
            { q: 'Y a-t-il des frais supplémentaires ?', a: 'Non. Le prix affiché est final. Des frais de poids s\'appliquent uniquement pour les colis > 10 kg (local) ou > 5 kg (inter-ville).' },
            { q: 'Quand payer ?', a: 'Le paiement se fait à la remise du colis (cash ou Mobile Money MTN/Orange). Pas de prépaiement requis.' },
          ].map((faq, i) => (
            <div key={i} className={i > 0 ? 'border-t border-gray-100 dark:border-gray-800 pt-4 mt-4' : ''}>
              <div className="font-semibold mb-1">❓ {faq.q}</div>
              <div className="text-gray-500 text-sm">{faq.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
