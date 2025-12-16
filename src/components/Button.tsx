import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', children, disabled, ...props }, ref) => {
    const baseStyles = 'rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 whitespace-nowrap';
    
    const variants = {
      primary: 'bg-[#ff5459] text-white hover:bg-[#e64449] active:scale-95 shadow-md hover:shadow-lg focus:ring-[#ff5459]',
      secondary: 'border-2 border-[#218089] text-[#218089] bg-transparent hover:bg-[#218089] hover:text-white active:scale-95 focus:ring-[#218089]',
      ghost: 'text-[#134252] hover:bg-gray-100 active:scale-95 focus:ring-gray-300'
    };
    
    const sizes = {
      sm: 'px-4 py-2 text-sm h-9',
      md: 'px-6 py-3 text-base h-11',
      lg: 'px-8 py-4 text-lg h-14'
    };
    
    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
