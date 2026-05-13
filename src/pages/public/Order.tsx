import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Zap, Clock } from 'lucide-react'
import { orderSchema, OrderFormData } from '../../utils/validators'
import { FormInput, FormSelect, FormTextarea } from '../../components/ui/FormInput'
import { Button } from '../../components/ui/Button'
import orderService, { calculateAmount } from '../../services/orderService'
import { ServiceSpeed, CITY_PRICING } from '../../types'

const CITIES = ['Douala', 'Yaoundé', 'Bafoussam', 'Buea', 'Limbe', 'Bamenda', 'Ngaoundéré', 'Garoua', 'Maroua', 'Ebolowa']
const PKG_TYPES = ['Document', 'Petit colis (< 5kg)', 'Colis moyen (5-20kg)', 'Gros colis (> 20kg)', 'Fragile', 'Alimentaire']

export default function Order() {
  const [orderType, setOrderType] = useState<'local' | 'intercity'>('local')
  const [serviceSpeed, setServiceSpeed] = useState<ServiceSpeed>('normal')
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    defaultValues: { orderType: 'local', pickupCity: 'Douala' },
  })

  const pickupCity = watch('pickupCity') || 'Douala'
  const weight = watch('weight')

  const total = calculateAmount(orderType, serviceSpeed, orderType === 'local' ? pickupCity : undefined, weight)
  const cityPricing = CITY_PRICING[pickupCity] || CITY_PRICING['default']

  const onSubmit = async (data: OrderFormData) => {
    setSubmitting(true)
    try {
      const result = await orderService.createOrder({ ...data, orderType, serviceSpeed })
      toast.success(`Commande ${result.orderId} créée ! Redirection WhatsApp...`)
      setTimeout(() => window.open(result.whatsappLink, '_blank'), 1200)
    } catch (err) {
      toast.error('Erreur lors de la création. Réessayez.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-gradient-to-r from-orange-50 to-purple-50 dark:from-orange-900/20 dark:to-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-full px-4 py-1.5 text-brand-purple text-sm font-semibold mb-3">Nouveau colis</div>
          <h1 className="font-display text-4xl font-extrabold mb-2">Créer une <span className="grad-text">commande</span></h1>
          <p className="text-gray-500">Remplissez le formulaire, nous vous contactons sur WhatsApp</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-card p-8">
          {/* Type tabs */}
          <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl mb-4">
            {[{ key: 'local', label: '🏙️ Livraison locale' }, { key: 'intercity', label: '🚚 Inter-ville' }].map(tab => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setOrderType(tab.key as any)}
                className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                  orderType === tab.key
                    ? 'bg-white dark:bg-gray-900 shadow-sm text-gray-900 dark:text-white'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Vitesse de livraison */}
          {orderType === 'local' && (
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">⚡ Vitesse de livraison</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setServiceSpeed('normal')}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    serviceSpeed === 'normal'
                      ? 'border-brand-blue bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Clock size={16} className={serviceSpeed === 'normal' ? 'text-brand-blue' : 'text-gray-400'} />
                    <span className="font-semibold text-sm">Normal</span>
                  </div>
                  <div className="text-xs text-gray-500">Livraison dans la journée</div>
                  <div className="font-bold text-brand-blue mt-1.5">
                    {(cityPricing?.normal || 2000).toLocaleString()} FCFA
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setServiceSpeed('express')}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    serviceSpeed === 'express'
                      ? 'border-brand-orange bg-orange-50 dark:bg-orange-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Zap size={16} className={serviceSpeed === 'express' ? 'text-brand-orange' : 'text-gray-400'} />
                    <span className="font-semibold text-sm">Express</span>
                    <span className="text-xs bg-brand-orange text-white px-1.5 py-0.5 rounded-full">Priorité</span>
                  </div>
                  <div className="text-xs text-gray-500">Livraison en moins de 2h</div>
                  <div className="font-bold text-brand-orange mt-1.5">
                    {(cityPricing?.express || 4000).toLocaleString()} FCFA
                  </div>
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Package info */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">📦 Informations colis</p>
              <div className="grid grid-cols-2 gap-4">
                <FormSelect label="Type de colis *" error={errors.packageType?.message} {...register('packageType')}>
                  <option value="">Sélectionnez...</option>
                  {PKG_TYPES.map(t => <option key={t}>{t}</option>)}
                </FormSelect>
                <FormInput label="Poids (kg)" type="number" step="0.1" min="0.1" placeholder="2.5" error={errors.weight?.message} {...register('weight', { valueAsNumber: true })} />
              </div>
              <FormTextarea label="Description" placeholder="Décrivez brièvement le contenu..." className="mt-4" {...register('description')} />
            </div>

            <hr className="border-gray-100 dark:border-gray-800" />

            {/* Sender */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">📤 Expéditeur</p>
              <div className="grid grid-cols-2 gap-4">
                <FormInput label="Nom complet *" placeholder="Jean Dupont" error={errors.clientName?.message} {...register('clientName')} />
                <FormInput label="Téléphone *" placeholder="+237 6XX XXX XXX" error={errors.clientPhone?.message} {...register('clientPhone')} />
              </div>
              <FormInput label="Adresse de collecte *" placeholder="Quartier, rue, repère..." className="mt-4" error={errors.pickupAddress?.message} {...register('pickupAddress')} />
              {orderType === 'local' ? (
                <FormSelect label="Ville *" className="mt-4" error={errors.pickupCity?.message} {...register('pickupCity')}>
                  {CITIES.map(c => <option key={c}>{c}</option>)}
                </FormSelect>
              ) : (
                <FormSelect label="Ville d'expédition" className="mt-4" {...register('pickupCity')}>
                  {CITIES.map(c => <option key={c}>{c}</option>)}
                </FormSelect>
              )}
            </div>

            <hr className="border-gray-100 dark:border-gray-800" />

            {/* Receiver */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">📥 Destinataire</p>
              <div className="grid grid-cols-2 gap-4">
                <FormInput label="Nom complet *" placeholder="Marie Kamga" error={errors.receiverName?.message} {...register('receiverName')} />
                <FormInput label="Téléphone *" placeholder="+237 6XX XXX XXX" error={errors.receiverPhone?.message} {...register('receiverPhone')} />
              </div>
              <FormInput label="Adresse de livraison *" placeholder="Quartier, rue, repère..." className="mt-4" error={errors.deliveryAddress?.message} {...register('deliveryAddress')} />
              {orderType === 'intercity' && (
                <FormSelect label="Ville de destination" className="mt-4" {...register('deliveryCity')}>
                  {CITIES.map(c => <option key={c}>{c}</option>)}
                </FormSelect>
              )}
              <FormTextarea label="Instructions spéciales" placeholder="Livrer en main propre, appeler avant, etc." className="mt-4" {...register('instructions')} />
            </div>

            <hr className="border-gray-100 dark:border-gray-800" />

            {/* Summary */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">💰 Résumé tarifaire</p>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Type de service</span>
                <span className="font-medium">{orderType === 'intercity' ? 'Inter-ville' : 'Locale'}</span>
              </div>
              {orderType === 'local' && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Vitesse</span>
                  <span className={`font-semibold ${serviceSpeed === 'express' ? 'text-brand-orange' : 'text-brand-blue'}`}>
                    {serviceSpeed === 'express' ? '⚡ Express' : '🕒 Normal'}
                  </span>
                </div>
              )}
              <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-200 dark:border-gray-700">
                <span>Total estimé</span>
                <span className="text-brand-orange">{total.toLocaleString()} FCFA</span>
              </div>
            </div>

            <Button type="submit" variant="grad" size="lg" fullWidth loading={submitting}>
              💬 Confirmer via WhatsApp
            </Button>
            <p className="text-center text-xs text-gray-400">🔒 Redirection sécurisée vers WhatsApp pour confirmation</p>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
