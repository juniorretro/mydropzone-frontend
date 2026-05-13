import React, { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { loginSchema, LoginFormData } from '../../utils/validators'
import { useAuth } from '../../hooks/useAuth'
import { FormInput } from '../../components/ui/FormInput'
import { Button } from '../../components/ui/Button'

export default function AdminLogin() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, loading, error, isAuthenticated, clearError } = useAuth()
  const from = (location.state as any)?.from?.pathname || '/admin/dashboard'

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'admin@mydropzone.cm', password: 'admin123' },
  })

  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true })
  }, [isAuthenticated])

  useEffect(() => { return () => { clearError() } }, [])

  const onSubmit = (data: LoginFormData) => login(data)

  return (
    <div className="min-h-screen bg-[#0F1C3F] flex items-center justify-center p-4 relative overflow-hidden">
      {/* BG effects */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-purple/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-brand-orange/15 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
          {/* Brand */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-grad mx-auto mb-4 flex items-center justify-center font-display font-extrabold text-white text-xl">
              DZ
            </div>
            <h1 className="font-display text-3xl font-extrabold text-white mb-1">Espace Admin</h1>
            <p className="text-white/45 text-sm">My DropZone Dashboard</p>
          </div>

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-red-500/15 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm mb-5"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-white/70 mb-1.5">Email</label>
              <input
                type="email"
                {...register('email')}
                placeholder="admin@mydropzone.cm"
                className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/12 text-white placeholder-white/25 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all text-sm"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-white/70 mb-1.5">Mot de passe</label>
              <input
                type="password"
                {...register('password')}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/12 text-white placeholder-white/25 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all text-sm"
              />
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <Button type="submit" variant="grad" size="lg" fullWidth loading={loading} className="mt-2">
              Se connecter
            </Button>
          </form>

          <p className="text-center text-xs text-white/25 mt-6">
            Démo : admin@mydropzone.cm / admin123
          </p>
        </div>

        <div className="text-center mt-4">
          <button
            onClick={() => navigate('/')}
            className="text-white/35 text-sm hover:text-white/70 transition-colors"
          >
            ← Retour au site
          </button>
        </div>
      </motion.div>
    </div>
  )
}
