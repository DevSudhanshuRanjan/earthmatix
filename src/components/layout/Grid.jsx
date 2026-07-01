import React from 'react';
import { cn } from '@/lib/utils';

export const Grid = ({ children, className, cols = 1, gap = 8, ...props }) => {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  const gridGap = {
    4: 'gap-4',
    6: 'gap-6',
    8: 'gap-8',
    12: 'gap-12',
    16: 'gap-16',
  };

  return (
    <div 
      className={cn("grid", gridCols[cols] || gridCols[1], gridGap[gap] || gridGap[8], className)}
      {...props}
    >
      {children}
    </div>
  );
};
