import React from 'react'
import clsx from 'clsx'

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  children: React.ReactNode
}

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const FormInput: React.FC<FormInputProps> = ({ label, error, hint, className, ...props }) => (
  <div className="flex flex-col gap-1">
    {label && <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</label>}
    <input
      className={clsx('form-input', error && 'error', className)}
      {...props}
    />
    {error && <p className="text-xs text-red-500">{error}</p>}
    {hint && !error && <p className="text-xs text-gray-400">{hint}</p>}
  </div>
)

export const FormSelect: React.FC<FormSelectProps> = ({ label, error, children, className, ...props }) => (
  <div className="flex flex-col gap-1">
    {label && <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</label>}
    <select
      className={clsx('form-input', error && 'error', className)}
      {...props}
    >
      {children}
    </select>
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
)

export const FormTextarea: React.FC<FormTextareaProps> = ({ label, error, className, ...props }) => (
  <div className="flex flex-col gap-1">
    {label && <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</label>}
    <textarea
      className={clsx('form-input min-h-[90px] resize-y', error && 'error', className)}
      {...props}
    />
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
)
