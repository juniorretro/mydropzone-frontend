import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '../../components/ui/Button'

const steps = [
  {
    num: 1,
    emoji: '📝',
    title: 'Créez votre commande en ligne',
    desc: 'Rendez-vous sur notre page Commander et remplissez le formulaire en 2 minutes. Choisissez votre type de service (local ou inter-ville), renseignez les adresses de collecte et de livraison, décrivez votre colis. Notre système calcule automatiquement le tarif.',
    link: '/commander',
    linkText: 'Commander maintenant →',
  },
  {
    num: 2,
    emoji: '💬',
    title: 'Confirmation via WhatsApp',
    desc: 'Après soumission du formulaire, vous êtes automatiquement redirigé vers WhatsApp avec toutes les informations de votre commande pré-remplies. Notre agent confirme les détails, vous communique le numéro de suivi et valide la commande en temps réel.',
    link: null,
    linkText: null,
  },
  {
    num: 3,
    emoji: '🏍',
    title: 'Collecte par notre livreur',
    desc: 'Un livreur vérifié et formé est assigné à votre commande. Il arrive à l\'adresse de collecte dans les délais impartis, remet un reçu et prend en charge votre colis. Vous recevez une notification de collecte sur WhatsApp.',
    link: null,
    linkText: null,
  },
  {
    num: 4,
    emoji: '📍',
    title: 'Suivi temps réel',
    desc: 'Suivez votre colis en temps réel sur notre page de tracking. Vous voyez la position du livreur sur la carte, l\'état d\'avancement et l\'heure estimée d\'arrivée. Le destinataire reçoit aussi des notifications automatiques.',
    link: '/tracking',
    linkText: 'Suivre un colis →',
  },
  {
    num: 5,
    emoji: '✅',
    title: 'Livraison & Confirmation',
    desc: 'Le livreur remet le colis au destinataire et prend une photo de preuve. Vous recevez une confirmation de livraison avec la photo et la signature. Notre service client reste disponible 7j/7 en cas de problème.',
    link: '/contact',
    linkText: 'Nous contacter →',
  },
]

export default function HowItWorks() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-20 px-4">
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-14">
          <div className="inline-block bg-gradient-to-r from-orange-50 to-purple-50 dark:from-orange-900/20 dark:to-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-full px-4 py-1.5 text-brand-purple text-sm font-semibold mb-3">
            Guide complet
          </div>
          <h1 className="font-display text-4xl font-extrabold mb-3">
            Comment <span className="grad-text">fonctionne</span> My DropZone ?
          </h1>
          <p className="text-gray-500">Tout le processus, de la commande à la livraison, expliqué pas à pas.</p>
        </div>

        <div className="space-y-5">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 flex gap-5"
            >
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-grad flex items-center justify-center font-display text-xl font-extrabold text-white shadow-glow">
                  {step.num}
                </div>
              </div>
              <div>
                <div className="text-2xl mb-1">{step.emoji}</div>
                <h3 className="font-display font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                {step.link && (
                  <button
                    onClick={() => navigate(step.link!)}
                    className="mt-3 text-sm font-semibold text-brand-orange hover:underline"
                  >
                    {step.linkText}
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="grad" size="lg" onClick={() => navigate('/commander')}>
            🚀 Commander maintenant
          </Button>
        </div>
      </div>
    </div>
  )
}
