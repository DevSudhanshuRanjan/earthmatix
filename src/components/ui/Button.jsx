import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export const Button = React.forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'default', 
  children, 
  ...props 
}, ref) => {
  
  const baseStyles = "inline-flex items-center justify-center font-inter text-sm font-medium tracking-wide uppercase transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-accent text-accent-foreground hover:bg-accent/90 shadow-[0_4px_20px_0_rgba(212,175,55,0.3)] border border-transparent",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-[0_4px_20px_0_rgba(34,139,34,0.3)] border border-transparent",
    outline: "border border-foreground/20 text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent shadow-sm",
    ghost: "hover:bg-foreground/5 text-foreground",
  };
  
  const sizes = {
    default: "h-12 py-2 px-8",
    sm: "h-9 px-4",
    lg: "h-14 px-10 text-base",
    icon: "h-12 w-12",
  };

  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
});

Button.displayName = "Button";
