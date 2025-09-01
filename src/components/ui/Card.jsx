import React from 'react'

export function Card({ children, className = '', variant = 'default', ...props }) {
  const baseClasses = 'rounded-lg border transition-colors'
  const variants = {
    default: 'bg-slate-800 border-slate-700',
    elevated: 'bg-slate-800 border-slate-700 shadow-lg'
  }

  return (
    <div 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '', ...props }) {
  return (
    <div className={`p-6 pb-0 ${className}`} {...props}>
      {children}
    </div>
  )
}

export function CardContent({ children, className = '', ...props }) {
  return (
    <div className={`p-6 ${className}`} {...props}>
      {children}
    </div>
  )
}

export function CardTitle({ children, className = '', ...props }) {
  return (
    <h3 className={`text-lg font-semibold text-white ${className}`} {...props}>
      {children}
    </h3>
  )
}