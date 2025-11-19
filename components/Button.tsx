import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  fullWidth?: boolean;
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  isLoading = false,
  className = '',
  disabled,
  ...props 
}) => {
  const baseStyles = "relative px-6 py-3 font-comic text-xl tracking-wider uppercase border-4 border-black transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-x-0 disabled:translate-y-0";
  
  const variants = {
    primary: "bg-comic-yellow text-black shadow-comic hover:-translate-y-1 hover:translate-x-[-1px] hover:shadow-comic-hover active:translate-y-1 active:shadow-none active:translate-x-[1px]",
    secondary: "bg-white text-black shadow-comic hover:-translate-y-1 hover:translate-x-[-1px] hover:shadow-comic-hover active:translate-y-1 active:shadow-none active:translate-x-[1px]",
    danger: "bg-comic-red text-white shadow-comic hover:-translate-y-1 hover:translate-x-[-1px] hover:shadow-comic-hover active:translate-y-1 active:shadow-none active:translate-x-[1px]"
  };

  return (
    <button 
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${fullWidth ? 'w-full' : ''} 
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="animate-spin mr-2">★</span>
          <span>FORGING...</span>
        </>
      ) : children}
    </button>
  );
};