import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Mot de passe trop court'),
})

export const orderSchema = z.object({
  orderType: z.enum(['local', 'intercity']),
  serviceSpeed: z.enum(['normal', 'express']).optional(),
  packageType: z.string().min(1, 'Sélectionnez un type de colis'),
  weight: z.number().positive().optional(),
  description: z.string().optional(),
  instructions: z.string().optional(),
  clientName: z.string().min(2, 'Nom trop court'),
  clientPhone: z.string().min(9, 'Numéro invalide'),
  pickupAddress: z.string().min(5, 'Adresse trop courte'),
  pickupCity: z.string().optional(),
  receiverName: z.string().min(2, 'Nom trop court'),
  receiverPhone: z.string().min(9, 'Numéro invalide'),
  deliveryAddress: z.string().min(5, 'Adresse trop courte'),
  deliveryCity: z.string().optional(),
})

export const courierSchema = z.object({
  name: z.string().min(3, 'Nom requis'),
  phone: z.string().min(9, 'Numéro invalide'),
  zone: z.string().min(2, 'Zone requise'),
  vehicle: z.enum(['moto', 'voiture', 'velo']),
})

export const contactSchema = z.object({
  name: z.string().min(2, 'Nom requis'),
  email: z.string().email('Email invalide'),
  subject: z.string().min(1, 'Sujet requis'),
  message: z.string().min(10, 'Message trop court'),
})

export type LoginFormData = z.infer<typeof loginSchema>
export type OrderFormData = z.infer<typeof orderSchema>
export type CourierFormData = z.infer<typeof courierSchema>
export type ContactFormData = z.infer<typeof contactSchema>
