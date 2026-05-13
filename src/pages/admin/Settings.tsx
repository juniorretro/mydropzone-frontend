import React from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { AdminLayout } from './Dashboard'
import { FormInput } from '../../components/ui/FormInput'
import { Button } from '../../components/ui/Button'

export default function Settings() {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      platformName: 'My DropZone',
      whatsappNumber: '+237 600 000 000',
      localPrice: 1500,
      expressPrice: 3000,
      intercityPrice: 5000,
      weightFeePerKg: 200,
    },
  })

  const onSubmit = () => {
    toast.success('Paramètres sauvegardés ✅')
  }

  return (
    <AdminLayout title="Paramètres">
      <div className="max-w-xl">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
          <h3 className="font-display font-bold text-lg mb-5">Paramètres généraux</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormInput label="Nom de la plateforme" {...register('platformName')} />
            <FormInput label="Numéro WhatsApp (avec indicatif)" {...register('whatsappNumber')} />

            <hr className="border-gray-100 dark:border-gray-800 my-2" />
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Tarifs (FCFA)</p>

            <div className="grid grid-cols-2 gap-4">
              <FormInput label="Livraison locale" type="number" {...register('localPrice', { valueAsNumber: true })} />
              <FormInput label="Livraison express" type="number" {...register('expressPrice', { valueAsNumber: true })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormInput label="Inter-villes" type="number" {...register('intercityPrice', { valueAsNumber: true })} />
              <FormInput label="Frais poids (/kg sup. 5kg)" type="number" {...register('weightFeePerKg', { valueAsNumber: true })} />
            </div>

            <Button type="submit" variant="grad" fullWidth>
              Sauvegarder les paramètres
            </Button>
          </form>
        </div>
      </div>
    </AdminLayout>
  )
}
