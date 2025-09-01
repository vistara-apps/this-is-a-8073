import React from 'react'

export function Input({ 
  className = '', 
  type = 'text',
  ...props 
}) {
  return (
    <input
      type={type}
      className={`block w-full px-3 py-2 border border-slate-600 rounded-lg bg-slate-800 text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${className}`}
      {...props}
    />
  )
}

export function Textarea({ 
  className = '', 
  ...props 
}) {
  return (
    <textarea
      className={`block w-full px-3 py-2 border border-slate-600 rounded-lg bg-slate-800 text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical ${className}`}
      {...props}
    />
  )
}