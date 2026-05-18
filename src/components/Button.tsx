import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
}

export default function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  size = 'md',
  disabled = false
}: ButtonProps) {
  const baseStyles = "relative px-8 py-3 rounded-xl font-bold tracking-[0.15em] uppercase transition-all duration-300 flex items-center justify-center overflow-hidden group";
  
  const variants = {
    primary: "bg-red-600 text-white hover:bg-red-700 shadow-[0_10px_20px_rgba(255,0,0,0.3)] hover:shadow-[0_15px_30px_rgba(255,0,0,0.4)]",
    secondary: "bg-white/5 border border-white/10 text-white hover:bg-white/10 backdrop-blur-md",
    outline: "border border-white/20 bg-transparent text-white hover:bg-white/5",
    danger: "bg-red-600 text-white hover:bg-red-700 shadow-lg",
  };

  const sizes = {
    sm: "px-4 py-1.5 text-[10px] md:px-5 md:py-2 md:text-[10px]",
    md: "px-6 py-2.5 text-[11px] md:px-8 md:py-3 md:text-xs",
    lg: "px-8 py-3 text-xs md:px-10 md:py-4 md:text-sm",
    xl: "px-10 py-4 text-sm md:px-14 md:py-6 md:text-lg",
  };

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.02, y: -2 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${
        disabled ? 'opacity-40 cursor-not-allowed shadow-none hover:bg-transparent pointer-events-none' : ''
      } ${className}`}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
