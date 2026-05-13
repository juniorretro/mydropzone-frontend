import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import { Plus } from 'lucide-react'
import { AdminLayout } from './Dashboard'
import { Table } from '../../components/ui/Table'
import { Modal } from '../../components/ui/Modal'
import { Button } from '../../components/ui/Button'
import { FormInput, FormSelect } from '../../components/ui/FormInput'
import { useOrders } from '../../hooks/useOrders'
import { Courier } from '../../types'
import { courierSchema, CourierFormData } from '../../utils/validators'
import { getInitials, vehicleLabel } from '../../utils/formatters'

export default function Couriers() {
  const [modalOpen, setModalOpen] = useState(false)
  const { couriers, couriersLoading, loadCouriers, addCourier } = useOrders()

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<CourierFormData>({
    resolver: zodResolver(courierSchema),
    defaultValues: { vehicle: 'moto' },
  })

  useEffect(() => { loadCouriers() }, [])

  const onSubmit = async (data: CourierFormData) => {
    try {
      await addCourier(data)
      toast.success(`${data.name} ajouté comme livreur ✅`)
      reset()
      setModalOpen(false)
    } catch {
      toast.error('Erreur lors de l\'ajout')
    }
  }

  const columns = [
    { key: 'name', header: 'Livreur', render: (c: Courier) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-grad flex items-center justify-center font-bold text-white text-sm">
          {getInitials(c.name)}
        </div>
        <div>
          <div className="font-medium">{c.name}</div>
          <div className="text-xs text-gray-400">{vehicleLabel[c.vehicle]}</div>
        </div>
      </div>
    )},
    { key: 'phone', header: 'Téléphone' },
    { key: 'zone', header: 'Zone' },
    { key: 'totalOrders', header: 'Livraisons', render: (c: Courier) => <span className="font-semibold">{c.totalOrders}</span> },
    { key: 'rating', header: 'Note', render: (c: Courier) => <span className="text-yellow-500 font-semibold">⭐ {c.rating}</span> },
    { key: 'status', header: 'Statut', render: (c: Courier) => (
      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
        c.status === 'active' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' :
        c.status === 'idle' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300' :
        'bg-gray-100 text-gray-500'
      }`}>
        {{ active: '● Actif', idle: '○ Libre', offline: '✕ Hors ligne' }[c.status]}
      </span>
    )},
    { key: 'actions', header: '', render: (c: Courier) => (
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => toast(`Profil de ${c.name}`, { icon: '👤' })}>
          Voir
        </Button>
      </div>
    )},
  ]

  return (
    <AdminLayout title="Livreurs">
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <h2 className="font-display font-bold">Gestion des livreurs ({couriers.length})</h2>
          <Button variant="grad" size="sm" icon={<Plus size={14} />} onClick={() => setModalOpen(true)}>
            Ajouter un livreur
          </Button>
        </div>
        <Table columns={columns} data={couriers} loading={couriersLoading} emptyMessage="Aucun livreur enregistré" />
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); reset() }}
        title="Ajouter un livreur"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => { setModalOpen(false); reset() }}>Annuler</Button>
            <Button variant="grad" size="sm" loading={isSubmitting} onClick={handleSubmit(onSubmit)}>Ajouter</Button>
          </>
        }
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormInput label="Prénom & Nom *" placeholder="Jean Fotso" error={errors.name?.message} {...register('name')} />
            <FormInput label="Téléphone *" placeholder="+237 6XX XXX XXX" error={errors.phone?.message} {...register('phone')} />
          </div>
          <FormInput label="Zone de couverture *" placeholder="Ex: Douala - Akwa" error={errors.zone?.message} {...register('zone')} />
          <FormSelect label="Type de véhicule" error={errors.vehicle?.message} {...register('vehicle')}>
            <option value="moto">🏍 Moto</option>
            <option value="voiture">🚗 Voiture</option>
            <option value="velo">🚲 Vélo</option>
          </FormSelect>
        </form>
      </Modal>
    </AdminLayout>
  )
}
