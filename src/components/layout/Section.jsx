import React from 'react';
import { cn } from '@/lib/utils';

export const Section = ({ children, className, id, ...props }) => {
  return (
    <section 
      id={id} 
      className={cn("w-full py-16 md:py-24 lg:py-32 relative overflow-hidden", className)}
      {...props}
    >
      {children}
    </section>
  );
};

export const Container = ({ children, className, ...props }) => {
  return (
    <div 
      className={cn("max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full", className)}
      {...props}
    >
      {children}
    </div>
  );
};
