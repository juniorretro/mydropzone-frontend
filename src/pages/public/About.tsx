import React from 'react'
import { motion } from 'framer-motion'

const team = [
  { initials: 'AP', name: 'Alain Pousse', role: 'CEO & Co-fondateur' },
  { initials: 'MN', name: 'Marie Nguemo', role: 'COO & Co-fondatrice' },
  { initials: 'JK', name: 'Jean Kamdem', role: 'CTO' },
  { initials: 'SB', name: 'Sandra Biyong', role: 'Directrice Ops' },
  { initials: 'RF', name: 'Roger Fotso', role: 'Responsable Livreurs' },
  { initials: 'CA', name: 'Claire Ateba', role: 'Marketing' },
]

const values = [
  { emoji: '⚡', title: 'Rapidité', desc: 'Chaque minute compte. Nous optimisons chaque étape pour vous livrer le plus vite possible.' },
  { emoji: '🔒', title: 'Fiabilité', desc: 'Vos colis sont entre de bonnes mains. Livreurs vérifiés, suivi complet, assurance incluse.' },
  { emoji: '💎', title: 'Transparence', desc: 'Prix clairs, communication directe. Aucune surprise dans vos factures ou délais.' },
  { emoji: '❤️', title: 'Cameroun d\'abord', desc: 'Nous construisons la logistique de demain pour le Cameroun, par des Camerounais.' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-20 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Mission */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="inline-block bg-gradient-to-r from-orange-50 to-purple-50 dark:from-orange-900/20 dark:to-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-full px-4 py-1.5 text-brand-purple text-sm font-semibold mb-4">
              Notre histoire
            </div>
            <h1 className="font-display text-4xl font-extrabold mb-5 leading-tight">
              Nous révolutionnons la <span className="grad-text">livraison</span> au Cameroun
            </h1>
            <p className="text-gray-500 leading-relaxed mb-4">
              My DropZone est né en 2022 à Douala d'une frustration simple : la livraison au Cameroun était trop lente, trop opaque, trop peu fiable. Nos fondateurs ont décidé de changer ça.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Aujourd'hui, nous sommes la plateforme de référence avec plus de 5 000 livraisons réussies par mois, couvrant 15 villes du Cameroun avec une flotte de livreurs vérifiés et formés.
            </p>
            <div className="flex gap-8">
              {[['2022', 'Fondée à Douala'], ['150+', 'Livreurs actifs'], ['15', 'Villes couvertes']].map(([v, l]) => (
                <div key={l}>
                  <div className="font-display text-2xl font-extrabold grad-text">{v}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="hidden md:flex bg-[#0F1C3F] rounded-3xl h-72 items-center justify-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-grad opacity-20" />
            <span className="text-8xl relative z-10">🚀</span>
          </motion.div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-extrabold">Nos <span className="grad-text">valeurs</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 text-center"
              >
                <div className="text-4xl mb-3">{v.emoji}</div>
                <h4 className="font-display font-bold mb-2">{v.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-extrabold">Notre <span className="grad-text">équipe</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-grad flex items-center justify-center font-display font-bold text-white text-lg mx-auto mb-3">
                  {member.initials}
                </div>
                <h4 className="font-display font-bold text-sm">{member.name}</h4>
                <p className="text-gray-400 text-xs mt-0.5">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
