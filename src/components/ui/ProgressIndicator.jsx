import React from 'react'

export function ProgressIndicator({ 
  value = 0, 
  max = 100, 
  variant = 'linear',
  className = '',
  size = 'md'
}) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))

  if (variant === 'circular') {
    const radius = size === 'sm' ? 16 : size === 'lg' ? 24 : 20
    const circumference = 2 * Math.PI * radius
    const strokeDasharray = circumference
    const strokeDashoffset = circumference - (percentage / 100) * circumference

    const sizes = {
      sm: 'w-10 h-10',
      md: 'w-12 h-12', 
      lg: 'w-16 h-16'
    }

    return (
      <div className={`${sizes[size]} ${className}`}>
        <svg className="transform -rotate-90 w-full h-full">
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke="currentColor"
            strokeWidth="2"
            fill="transparent"
            className="text-slate-700"
          />
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke="currentColor"
            strokeWidth="2"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            className="text-blue-500 transition-all duration-300"
            strokeLinecap="round"
          />
        </svg>
      </div>
    )
  }

  return (
    <div className={`w-full bg-slate-700 rounded-full h-2 ${className}`}>
      <div 
        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}