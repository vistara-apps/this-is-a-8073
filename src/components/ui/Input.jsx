import React, { forwardRef } from 'react'

const InputBase = forwardRef(({
  className = '',
  type = 'text',
  error,
  disabled = false,
  fullWidth = true,
  size = 'md',
  variant = 'default',
  icon,
  iconPosition = 'left',
  ...props
}, ref) => {
  const baseClasses = 'border rounded-lg bg-slate-800 text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200'
  
  const variants = {
    default: 'border-slate-600 hover:border-slate-500',
    error: 'border-red-500 hover:border-red-400 focus:ring-red-500',
    success: 'border-green-500 hover:border-green-400 focus:ring-green-500'
  }
  
  const sizes = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-3 py-2 text-base',
    lg: 'px-4 py-3 text-lg'
  }
  
  const widthClass = fullWidth ? 'w-full' : 'w-auto';
  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : '';
  const selectedVariant = error ? 'error' : variant;
  
  // Handle icon positioning
  const iconClass = icon ? (iconPosition === 'left' ? 'pl-10' : 'pr-10') : '';
  
  return (
    <div className={`relative ${widthClass}`}>
      {icon && iconPosition === 'left' && (
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
          {icon}
        </div>
      )}
      
      <input
        ref={ref}
        type={type}
        disabled={disabled}
        className={`${baseClasses} ${variants[selectedVariant]} ${sizes[size]} ${widthClass} ${iconClass} ${disabledClass} ${className}`}
        aria-invalid={error ? 'true' : 'false'}
        {...props}
      />
      
      {icon && iconPosition === 'right' && (
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
          {icon}
        </div>
      )}
      
      {error && typeof error === 'string' && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  )
})

InputBase.displayName = 'Input'

export const Input = InputBase

export const Textarea = forwardRef(({
  className = '',
  error,
  disabled = false,
  fullWidth = true,
  rows = 4,
  ...props
}, ref) => {
  const baseClasses = 'block border border-slate-600 rounded-lg bg-slate-800 text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical px-3 py-2 transition-all duration-200'
  
  const widthClass = fullWidth ? 'w-full' : 'w-auto';
  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : '';
  const errorClass = error ? 'border-red-500 focus:ring-red-500' : '';
  
  return (
    <div className={widthClass}>
      <textarea
        ref={ref}
        rows={rows}
        disabled={disabled}
        className={`${baseClasses} ${widthClass} ${disabledClass} ${errorClass} ${className}`}
        aria-invalid={error ? 'true' : 'false'}
        {...props}
      />
      
      {error && typeof error === 'string' && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  )
})

Textarea.displayName = 'Textarea'

export const FormGroup = forwardRef(({
  children,
  label,
  htmlFor,
  helperText,
  error,
  required,
  className = '',
  ...props
}, ref) => {
  return (
    <div ref={ref} className={`mb-4 ${className}`} {...props}>
      {label && (
        <label 
          htmlFor={htmlFor} 
          className="block text-sm font-medium text-slate-300 mb-2"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      {children}
      
      {helperText && !error && (
        <p className="mt-1 text-sm text-slate-400">{helperText}</p>
      )}
      
      {error && typeof error === 'string' && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  )
})

FormGroup.displayName = 'FormGroup'
