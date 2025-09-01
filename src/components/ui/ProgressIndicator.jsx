import React from 'react'

export function ProgressIndicator({ 
  value = 0, 
  max = 100, 
  variant = 'linear',
  className = '',
  size = 'md',
  color = 'primary',
  showValue = false,
  label,
  animated = true,
  thickness = 'md',
  ...props
}) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))
  
  const colors = {
    primary: 'text-blue-500 bg-blue-500/20',
    secondary: 'text-purple-500 bg-purple-500/20',
    success: 'text-green-500 bg-green-500/20',
    danger: 'text-red-500 bg-red-500/20',
    warning: 'text-yellow-500 bg-yellow-500/20',
    info: 'text-cyan-500 bg-cyan-500/20'
  }
  
  const thicknesses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
    xl: 'h-4'
  }
  
  const selectedColor = colors[color] || colors.primary
  const colorClasses = selectedColor.split(' ')
  const bgColorClass = colorClasses[1]
  const fillColorClass = colorClasses[0].replace('text-', 'bg-')
  const animationClass = animated ? 'transition-all duration-300' : ''

  if (variant === 'circular') {
    const radius = size === 'sm' ? 16 : size === 'lg' ? 24 : size === 'xl' ? 32 : 20
    const circumference = 2 * Math.PI * radius
    const strokeDasharray = circumference
    const strokeDashoffset = circumference - (percentage / 100) * circumference
    const strokeWidth = thickness === 'sm' ? 2 : thickness === 'lg' ? 4 : thickness === 'xl' ? 6 : 3

    const sizes = {
      sm: 'w-10 h-10',
      md: 'w-12 h-12', 
      lg: 'w-16 h-16',
      xl: 'w-24 h-24'
    }

    return (
      <div className={`relative ${sizes[size]} ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax={max} aria-label={label} {...props}>
        <svg className="transform -rotate-90 w-full h-full">
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-slate-700"
          />
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            className={`${colorClasses[0]} ${animationClass}`}
            strokeLinecap="round"
          />
        </svg>
        
        {showValue && (
          <div className="absolute inset-0 flex items-center justify-center text-sm font-medium text-white">
            {Math.round(percentage)}%
          </div>
        )}
      </div>
    )
  }
  
  // For indeterminate progress
  if (value === null || value === undefined) {
    return (
      <div 
        className={`w-full ${bgColorClass} rounded-full ${thicknesses[thickness]} overflow-hidden ${className}`}
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label={label || "Loading..."}
        {...props}
      >
        <div 
          className={`${fillColorClass} ${thicknesses[thickness]} rounded-full animate-pulse-slow`}
          style={{ width: '40%', animation: 'indeterminate 1.5s infinite cubic-bezier(0.65, 0.815, 0.735, 0.395)' }}
        />
        <style jsx>{`
          @keyframes indeterminate {
            0% {
              transform: translateX(-100%);
            }
            100% {
              transform: translateX(200%);
            }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div 
      className={`relative w-full ${bgColorClass} rounded-full ${thicknesses[thickness]} ${className}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin="0"
      aria-valuemax={max}
      aria-label={label}
      {...props}
    >
      <div 
        className={`${fillColorClass} ${thicknesses[thickness]} rounded-full ${animationClass}`}
        style={{ width: `${percentage}%` }}
      />
      
      {showValue && (
        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
          {Math.round(percentage)}%
        </div>
      )}
    </div>
  )
}
