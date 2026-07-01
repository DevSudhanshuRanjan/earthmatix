import React from 'react';
import { cn } from '@/lib/utils';

export const Heading = ({ children, className, ...props }) => {
  return (
    <h1
      className={cn("font-ramillas text-4xl md:text-5xl lg:text-6xl text-foreground font-semibold tracking-tight", className)}
      {...props}
    >
      {children}
    </h1>
  );
};

export const Subheading = ({ children, className, ...props }) => {
  return (
    <h2
      className={cn("font-priestacy text-2xl md:text-3xl text-accent font-medium tracking-wide", className)}
      {...props}
    >
      {children}
    </h2>
  );
};

export const Text = ({ children, className, as: Component = 'p', ...props }) => {
  return (
    <Component
      className={cn("font-inter text-base md:text-lg text-foreground/80 leading-relaxed", className)}
      {...props}
    >
      {children}
    </Component>
  );
};
