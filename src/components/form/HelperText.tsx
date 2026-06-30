import * as React from 'react';

import Typography from '@/components/Typography';
import { cn } from '@/lib/utils';

export default function HelperText({
  children,
  className,
  helperTextClassName,
}: {
  children: React.ReactNode;
  className?: string;
  helperTextClassName?: string;
}) {
  return (
    <div className={cn('flex space-x-1', className)}>
      <Typography
        as='p'
        weight='medium'
        variant='b3'
        className={cn(
          'text-base !leading-tight text-grey-purple-800',
          helperTextClassName,
        )}
      >
        {children}
      </Typography>
    </div>
  );
}
