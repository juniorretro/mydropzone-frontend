import React from 'react'
import { motion } from 'framer-motion'
import clsx from 'clsx'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg' | 'none'
  onClick?: () => void
}

const paddingMap = { none: '', sm: 'p-4', md: 'p-6', lg: 'p-8' }

export const Card: React.FC<CardProps> = ({
  children, className, hover = false, padding = 'md', onClick,
}) => (
  <motion.div
    whileHover={hover ? { y: -4 } : undefined}
    onClick={onClick}
    className={clsx(
      'bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 transition-all duration-300',
      hover && 'cursor-pointer hover:shadow-hover hover:border-purple-200 dark:hover:border-purple-800',
      paddingMap[padding],
      className
    )}
    style={{ boxShadow: '0 4px 24px rgba(123,44,255,0.08), 0 1px 4px rgba(0,0,0,0.04)' }}
  >
    {children}
  </motion.div>
)

export const StatCard: React.FC<{
  icon: string
  value: string | number
  label: string
  change?: string
  changeType?: 'up' | 'down'
  color?: string
}> = ({ icon, value, label, change, changeType = 'up', color = 'rgba(255,122,0,0.1)' }) => (
  <Card className="relative overflow-hidden">
    <div className="absolute bottom-0 left-0 right-0 h-1 bg-grad" />
    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4" style={{ background: color }}>
      {icon}
    </div>
    <div className="font-display text-3xl font-extrabold text-gray-900 dark:text-white">{value}</div>
    <div className="text-sm text-gray-400 mt-1">{label}</div>
    {change && (
      <div className={clsx('text-xs font-semibold mt-2', changeType === 'up' ? 'text-emerald-500' : 'text-red-400')}>
        {changeType === 'up' ? '↑' : '↓'} {change}
      </div>
    )}
  </Card>
)
