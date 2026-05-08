import React from 'react';
import LoadingSpinner from './LoadingSpinner';

const Button = ({ 
  children, 
  variant = 'primary', 
  type = 'button', 
  fullWidth = false, 
  isLoading = false,
  disabled = false,
  onClick,
  className = ''
}) => {
  const baseClasses = 'relative inline-flex justify-center items-center py-2.5 px-5 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-navy-900 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden';
  
  const variants = {
    primary: 'bg-amber-500 text-navy-900 hover:bg-amber-400 focus:ring-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]',
    glass: 'glass-panel text-white hover:bg-white/10 focus:ring-amber-500',
    secondary: 'bg-white/5 text-zinc-200 hover:bg-white/10 focus:ring-zinc-500 border border-white/10',
    danger: 'bg-red-500/10 text-red-400 hover:bg-red-500/20 focus:ring-red-500 border border-red-500/20',
    ghost: 'bg-transparent text-zinc-400 hover:text-white hover:bg-white/5 focus:ring-white/20'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${widthClass} ${className}`}
    >
      <span className={isLoading ? 'opacity-0' : 'opacity-100 flex items-center justify-center gap-2'}>
        {children}
      </span>
      {isLoading && (
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <LoadingSpinner size="sm" color={variant === 'primary' ? 'text-navy-900' : 'text-amber-500'} />
        </span>
      )}
    </button>
  );
};

export default Button;
