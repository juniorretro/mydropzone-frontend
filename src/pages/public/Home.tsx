import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Zap, MapPin, Shield, MessageCircle, Globe, DollarSign } from 'lucide-react'

const features = [
  { icon: <Zap size={22} className="text-brand-orange" />, bg: 'bg-orange-50 dark:bg-orange-900/20', title: 'Express & Ponctuel', desc: 'Livraison en 2h en ville, garantie le jour même avant 14h. Fini l\'attente.' },
  { icon: <MapPin size={22} className="text-brand-pink" />, bg: 'bg-pink-50 dark:bg-pink-900/20', title: 'Tracking Temps Réel', desc: 'Suivez votre colis sur la carte. Voyez exactement où est votre livreur.' },
  { icon: <Shield size={22} className="text-brand-purple" />, bg: 'bg-purple-50 dark:bg-purple-900/20', title: '100% Sécurisé', desc: 'Vos colis sont assurés. Livreurs vérifiés et formés. Satisfaction garantie.' },
  { icon: <MessageCircle size={22} className="text-brand-blue" />, bg: 'bg-blue-50 dark:bg-blue-900/20', title: 'Commande via WhatsApp', desc: 'Confirmation immédiate sur WhatsApp. Aucun compte requis.' },
  { icon: <Globe size={22} className="text-brand-yellow" />, bg: 'bg-yellow-50 dark:bg-yellow-900/20', title: 'Inter-villes', desc: 'Douala ↔ Yaoundé ↔ Bafoussam et 15+ villes. Tout le Cameroun.' },
  { icon: <DollarSign size={22} className="text-brand-red" />, bg: 'bg-red-50 dark:bg-red-900/20', title: 'Prix Transparents', desc: 'Tarifs clairs dès le départ. Aucune surprise. Payez ce qui est annoncé.' },
]

const steps = [
  { num: '01', title: 'Remplissez le formulaire', desc: 'Indiquez adresses de collecte, livraison et type de colis en quelques secondes.' },
  { num: '02', title: 'Confirmez sur WhatsApp', desc: 'Redirection automatique vers WhatsApp pour confirmer et discuter des détails.' },
  { num: '03', title: 'Le livreur arrive', desc: 'Un livreur vérifié est assigné. Il collecte votre colis et vous notifie.' },
  { num: '04', title: 'Livraison confirmée', desc: 'Le destinataire reçoit le colis avec photo de preuve et confirmation.' },
]

const fadeUp = { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } }

export default function Home() {
  const navigate = useNavigate()

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="min-h-screen bg-[#0F1C3F] flex items-center relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-brand-purple/20 blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-brand-orange/15 blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '64px 64px' }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-24 w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 rounded-full px-4 py-1.5 text-brand-orange text-sm font-semibold mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
                Livraison express au Cameroun 🇨🇲
              </div>
              <h1 className="font-display text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] mb-5">
                Livraison <span className="grad-text">rapide & fiable</span> à votre porte
              </h1>
              <p className="text-white/65 text-lg leading-relaxed mb-8 max-w-lg">
                My DropZone, c'est la plateforme de livraison #1 au Cameroun. Commandez en ligne, suivez en temps réel, recevez en express.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" variant="grad" onClick={() => navigate('/commander')}>
                  🚀 Commander maintenant
                </Button>
                <Button size="lg" variant="ghost" onClick={() => navigate('/tracking')}>
                  📍 Suivre un colis
                </Button>
              </div>
              {/* Stats */}
              <div className="flex gap-8 mt-12">
                {[['5K+', 'Livraisons'], ['15', 'Villes'], ['98%', 'Satisfaction'], ['2h', 'Délai moyen']].map(([n, l]) => (
                  <div key={l}>
                    <div className="font-display text-2xl font-extrabold grad-text">{n}</div>
                    <div className="text-white/45 text-xs mt-0.5">{l}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero card */}
            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.2 }} className="hidden lg:block">
              <div className="bg-white/8 backdrop-blur-xl border border-white/12 rounded-3xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-display font-bold text-white text-sm">📦 MDZ-2024-087</span>
                  <span className="bg-grad text-white text-xs font-bold px-3 py-1 rounded-full">En route</span>
                </div>
                {/* Progress steps */}
                <div className="flex items-center gap-2 mb-5">
                  {[{done:true,icon:'✓',label:'Collecte'},{done:true,icon:'✓',label:'Transit'},{done:false,icon:'🏍',label:'En route',active:true},{done:false,icon:'🏠',label:'Livré'}].map((step, i) => (
                    <React.Fragment key={i}>
                      <div className="flex flex-col items-center gap-1.5">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step.done ? 'bg-grad text-white' : step.active ? 'border-2 border-brand-orange text-brand-orange' : 'border-2 border-white/20 text-white/30'}`}>{step.icon}</div>
                        <div className="text-xs text-white/50 text-center">{step.label}</div>
                      </div>
                      {i < 3 && <div className={`flex-1 h-0.5 mb-4 ${step.done ? 'bg-grad' : 'bg-white/15'}`} />}
                    </React.Fragment>
                  ))}
                </div>
                {/* Courier */}
                <div className="flex items-center gap-3 bg-white/6 rounded-xl p-3">
                  <div className="w-10 h-10 rounded-full bg-grad flex items-center justify-center font-bold text-white text-sm">KF</div>
                  <div>
                    <div className="text-white font-semibold text-sm">Kevin Fotso</div>
                    <div className="text-yellow-400 text-xs">⭐⭐⭐⭐⭐ 5.0</div>
                  </div>
                  <div className="ml-auto text-white/55 text-sm">~15 min</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block bg-gradient-to-r from-orange-50 to-purple-50 dark:from-orange-900/20 dark:to-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-full px-4 py-1.5 text-brand-purple text-sm font-semibold mb-3">Pourquoi My DropZone ?</div>
            <h2 className="font-display text-4xl font-extrabold mb-3">La livraison <span className="grad-text">réinventée</span></h2>
            <p className="text-gray-500 max-w-xl mx-auto">Une expérience moderne, transparente et fiable pour particuliers et entreprises.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Card hover className="h-full">
                  <div className={`w-12 h-12 ${f.bg} rounded-2xl flex items-center justify-center mb-4`}>{f.icon}</div>
                  <h3 className="font-display font-bold text-lg mb-2">{f.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block bg-gradient-to-r from-orange-50 to-purple-50 dark:from-orange-900/20 dark:to-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-full px-4 py-1.5 text-brand-purple text-sm font-semibold mb-3">Simple en 4 étapes</div>
            <h2 className="font-display text-4xl font-extrabold">Comment ça <span className="grad-text">fonctionne</span> ?</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-grad flex items-center justify-center font-display text-xl font-extrabold text-white mx-auto mb-4 shadow-glow">
                  {i + 1}
                </div>
                <h3 className="font-display font-bold mb-2">{step.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#0F1C3F] rounded-[28px] p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(123,44,255,0.3),transparent)]" />
            <div className="relative z-10">
              <h2 className="font-display text-4xl font-extrabold text-white mb-3">Prêt à expédier votre premier colis ?</h2>
              <p className="text-white/60 mb-8">Rejoignez +5 000 clients qui font confiance à My DropZone chaque mois.</p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Button size="lg" variant="grad" onClick={() => navigate('/commander')}>🚀 Commander maintenant</Button>
                <Button size="lg" variant="ghost" onClick={() => navigate('/contact')}>📞 Nous contacter</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
