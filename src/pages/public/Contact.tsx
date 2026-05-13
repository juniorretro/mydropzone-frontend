import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { contactSchema, ContactFormData } from '../../utils/validators'
import { FormInput, FormSelect, FormTextarea } from '../../components/ui/FormInput'
import { Button } from '../../components/ui/Button'

const contactInfo = [
  { icon: '📞', title: 'Téléphone', lines: ['+237 6XX XXX XXX', 'Lun-Sam 8h-20h'] },
  { icon: '💬', title: 'WhatsApp', lines: ['Réponse en moins de 5min', '7j/7 de 7h à 22h'] },
  { icon: '✉️', title: 'Email', lines: ['contact@mydropzone.cm', 'Réponse sous 24h'] },
  { icon: '📍', title: 'Bureau', lines: ['Douala, Akwa', 'Face au marché central'] },
]

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (_data: ContactFormData) => {
    await new Promise(r => setTimeout(r, 800))
    toast.success('Message envoyé ! Nous vous répondrons dans les 24h.')
    reset()
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-20 px-4">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-14">
          <div className="inline-block bg-gradient-to-r from-orange-50 to-purple-50 dark:from-orange-900/20 dark:to-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-full px-4 py-1.5 text-brand-purple text-sm font-semibold mb-3">
            Nous contacter
          </div>
          <h1 className="font-display text-4xl font-extrabold mb-3">
            On est là pour <span className="grad-text">vous aider</span>
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Info */}
          <div>
            <div className="space-y-5 mb-8">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-50 to-purple-50 dark:from-orange-900/20 dark:to-purple-900/20 flex items-center justify-center text-xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold mb-0.5">{item.title}</h4>
                    {item.lines.map(l => <p key={l} className="text-gray-500 text-sm">{l}</p>)}
                  </div>
                </motion.div>
              ))}
            </div>
            {/* WhatsApp quick button */}
            <a
              href="https://wa.me/237600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-5 py-3 rounded-xl transition-colors"
            >
              💬 Ouvrir WhatsApp directement
            </a>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-7 shadow-card"
          >
            <h3 className="font-display font-bold text-xl mb-5">Envoyer un message</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormInput label="Nom" placeholder="Votre nom" error={errors.name?.message} {...register('name')} />
                <FormInput label="Email" type="email" placeholder="email@exemple.com" error={errors.email?.message} {...register('email')} />
              </div>
              <FormSelect label="Sujet" error={errors.subject?.message} {...register('subject')}>
                <option value="">Sélectionnez un sujet</option>
                <option>Commande / Suivi</option>
                <option>Problème livraison</option>
                <option>Partenariat entreprise</option>
                <option>Autre</option>
              </FormSelect>
              <FormTextarea
                label="Message"
                placeholder="Décrivez votre demande..."
                error={errors.message?.message}
                {...register('message')}
              />
              <Button type="submit" variant="grad" fullWidth loading={isSubmitting}>
                Envoyer le message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
