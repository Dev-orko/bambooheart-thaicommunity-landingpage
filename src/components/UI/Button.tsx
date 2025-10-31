import React from 'react'
import { motion } from 'framer-motion'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  className?: string
  disabled?: boolean
  ariaLabel?: string
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  disabled = false,
  ariaLabel,
}) => {
  const baseStyles = 'font-sans font-semibold rounded-lg transition-smooth focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variantStyles = {
    primary: 'bg-coral-dawn text-white hover:bg-chiang-mai-clay focus:ring-coral-dawn shadow-md hover:shadow-lg',
    secondary: 'bg-gulf-blue text-white hover:bg-opacity-90 focus:ring-gulf-blue shadow-md hover:shadow-lg',
    outline: 'bg-transparent border-2 border-coral-dawn text-coral-dawn hover:bg-coral-dawn hover:text-white focus:ring-coral-dawn',
    ghost: 'bg-transparent text-gulf-blue hover:bg-temple-ivory hover:bg-opacity-50 focus:ring-gulf-blue',
  }
  
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  )
}

export default Button
