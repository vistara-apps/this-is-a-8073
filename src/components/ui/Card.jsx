import React from 'react'

export function Card({ 
  children, 
  className = '', 
  variant = 'default', 
  hover = false,
  onClick,
  ...props 
}) {
  const baseClasses = 'rounded-xl border transition-all duration-200'
  const variants = {
    default: 'bg-slate-800 border-slate-700',
    elevated: 'bg-slate-800 border-slate-700 shadow-lg',
    outline: 'bg-transparent border-slate-700',
    accent: 'bg-slate-800 border-blue-500/30'
  }
  
  const hoverClasses = hover ? 'hover:bg-slate-750 hover:border-slate-600 cursor-pointer' : ''
  
  return (
    <div 
      className={`${baseClasses} ${variants[variant]} ${hoverClasses} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick(e) : undefined}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '', ...props }) {
  return (
    <div className={`p-6 pb-2 ${className}`} {...props}>
      {children}
    </div>
  )
}

export function CardContent({ children, className = '', padding = 'default', ...props }) {
  const paddingClasses = {
    'default': 'p-6',
    'compact': 'p-4',
    'none': 'p-0'
  }
  
  return (
    <div className={`${paddingClasses[padding] || 'p-6'} ${className}`} {...props}>
      {children}
    </div>
  )
}

export function CardTitle({ children, className = '', as = 'h3', ...props }) {
  const Component = as
  
  return (
    <Component className={`text-lg font-semibold text-white mb-2 ${className}`} {...props}>
      {children}
    </Component>
  )
}

export function CardFooter({ children, className = '', ...props }) {
  return (
    <div className={`p-6 pt-2 mt-auto border-t border-slate-700/50 ${className}`} {...props}>
      {children}
    </div>
  )
}

export function CardDescription({ children, className = '', ...props }) {
  return (
    <p className={`text-sm text-slate-400 mt-1 ${className}`} {...props}>
      {children}
    </p>
  )
}
