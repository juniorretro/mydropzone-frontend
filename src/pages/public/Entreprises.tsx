import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { ShoppingBag, Building2, Package, BarChart2, Plug, CreditCard } from 'lucide-react'

const solutions = [
  { icon: <ShoppingBag size={22} className="text-brand-orange" />, bg: 'bg-orange-50 dark:bg-orange-900/20', title: 'E-commerce & Boutiques', desc: 'Intégration simple pour vos commandes en ligne. Livraisons automatisées dès réception d\'une commande.' },
  { icon: <Building2 size={22} className="text-brand-blue" />, bg: 'bg-blue-50 dark:bg-blue-900/20', title: 'Courrier d\'Entreprise', desc: 'Gestion de vos envois internes et externes. Tableau de bord dédié avec facturation mensuelle.' },
  { icon: <Package size={22} className="text-brand-purple" />, bg: 'bg-purple-50 dark:bg-purple-900/20', title: 'Livraisons en Masse', desc: 'Envoyez des centaines de colis simultanément. Optimisation des tournées, réduction des coûts.' },
  { icon: <BarChart2 size={22} className="text-brand-pink" />, bg: 'bg-pink-50 dark:bg-pink-900/20', title: 'Tableau de Bord Pro', desc: 'Accès à un portail dédié avec statistiques, rapports et historique complet de toutes vos livraisons.' },
  { icon: <Plug size={22} className="text-brand-yellow" />, bg: 'bg-yellow-50 dark:bg-yellow-900/20', title: 'API d\'Intégration', desc: 'Connectez votre système directement à notre API. Documentation complète, support technique dédié.' },
  { icon: <CreditCard size={22} className="text-brand-red" />, bg: 'bg-red-50 dark:bg-red-900/20', title: 'Facturation Mensuelle', desc: 'Payez une fois par mois sur facture. Réductions volumes à partir de 50 livraisons/mois.' },
]

const stats = [
  { value: '150+', label: 'Entreprises clientes' },
  { value: '50%', label: 'Réduction coûts logistiques' },
  { value: '48h', label: 'Intégration API' },
  { value: '24/7', label: 'Support dédié' },
]

export default function Entreprises() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-block bg-gradient-to-r from-orange-50 to-purple-50 dark:from-orange-900/20 dark:to-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-full px-4 py-1.5 text-brand-purple text-sm font-semibold mb-3">
            Solutions B2B
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold mb-4">
            My DropZone pour les <span className="grad-text">Entreprises</span>
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            Externalisez votre logistique. Concentrez-vous sur votre cœur de métier.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 text-center"
            >
              <div className="font-display text-3xl font-extrabold grad-text">{s.value}</div>
              <div className="text-sm text-gray-500 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Solutions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {solutions.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Card hover className="h-full">
                <div className={`w-12 h-12 ${s.bg} rounded-2xl flex items-center justify-center mb-4`}>{s.icon}</div>
                <h3 className="font-display font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA dark banner */}
        <div className="bg-[#0F1C3F] rounded-3xl p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(123,44,255,0.3),transparent)]" />
          <div className="relative z-10">
            <h3 className="font-display text-3xl font-extrabold text-white mb-3">
              Parlez à notre équipe commerciale
            </h3>
            <p className="text-white/55 mb-6 text-lg">Obtenez un devis personnalisé en moins de 24h</p>
            <Button variant="grad" size="lg" onClick={() => navigate('/contact')}>
              Demander un devis gratuit
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
