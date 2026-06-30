import * as React from 'react';

import Typography from '@/components/Typography';
import { cn } from '@/lib/utils';

export default function ErrorMessage({
  children,
  className,
  errorTextClassName,
}: {
  children: string | React.ReactNode;
  className?: string;
  errorTextClassName?: string;
}) {
  return (
    <div className={cn('flex space-x-1', className)}>
      <Typography
        as='p'
        weight='medium'
        variant='b4'
        className={cn(
          'text-sm !leading-tight text-danger-normal',
          errorTextClassName,
        )}
      >
        {children}
      </Typography>
    </div>
  );
}
