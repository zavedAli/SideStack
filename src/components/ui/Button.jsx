import { forwardRef } from 'react';

const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}, ref) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A63] disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-[#2F4A63] text-white hover:bg-[#131B2B]',
    secondary: 'bg-white text-[#2F4A63] border border-[#2F4A63] hover:bg-[#CFEAE0]/35',
    outline: 'bg-white border border-slate-300 text-[#131B2B] hover:bg-slate-50',
    ghost: 'text-[#2F4A63] hover:text-[#131B2B] hover:bg-[#CFEAE0]/30'
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <button ref={ref} className={classes} {...props}>
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
