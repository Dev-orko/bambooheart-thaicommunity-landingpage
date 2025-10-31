import React from 'react'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'success' | 'info' | 'warning' | 'default'
  className?: string
}

const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default',
  className = '' 
}) => {
  const baseStyles = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium'
  
  const variantStyles = {
    success: 'bg-jungle-sage bg-opacity-20 text-jungle-sage',
    info: 'bg-gulf-blue bg-opacity-20 text-gulf-blue',
    warning: 'bg-coral-dawn bg-opacity-20 text-coral-dawn',
    default: 'bg-gray-100 text-gray-700',
  }

  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  )
}

export default Badge
