import React from 'react'

/**
 * Card component for consistent container styling
 */
export const Card = React.forwardRef(({
  children,
  className = '',
  hover = false,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={`
        bg-white rounded-xl border border-slate-200 
        shadow-sm hover:shadow-md transition-all duration-200
        ${hover ? 'hover:border-slate-300 cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
})

Card.displayName = 'Card'

/**
 * Input component with modern styling
 */
export const Input = React.forwardRef(({
  label,
  error,
  helperText,
  icon: Icon,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-3 text-slate-400">
            <Icon size={20} />
          </div>
        )}
        <input
          ref={ref}
          className={`
            w-full px-4 py-2.5 rounded-lg border-2 border-slate-200
            focus:border-indigo-500 focus:outline-none focus:ring-0
            transition-colors duration-200 background-color transition-colors
            ${Icon ? 'pl-10' : ''} ${error ? 'border-red-500' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      {helperText && <p className="text-slate-500 text-sm mt-1">{helperText}</p>}
    </div>
  )
})

Input.displayName = 'Input'

/**
 * Badge component for tags and labels
 */
export const Badge = ({
  variant = 'default',
  children,
  className = '',
}) => {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    sale: 'bg-red-100 text-red-700 font-semibold',
    new: 'bg-emerald-100 text-emerald-700 font-semibold',
    featured: 'bg-indigo-100 text-indigo-700 font-semibold',
    warning: 'bg-yellow-100 text-yellow-700',
  }

  return (
    <span className={`
      inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
      ${variants[variant]} ${className}
    `}>
      {children}
    </span>
  )
}

/**
 * Skeleton loader component
 */
export const Skeleton = ({
  width = 'w-full',
  height = 'h-4',
  className = '',
}) => {
  return (
    <div className={`
      ${width} ${height} ${className}
      bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200
      rounded-lg animate-pulse
    `} />
  )
}
