import { ReactNode } from 'react';

import Typography from '@/components/Typography';
import { cn } from '@/lib/utils';

export default function LabelText({
  children,
  labelTextClasname,
  required,
}: {
  children: ReactNode;
  labelTextClasname?: string;
  required?: boolean;
}) {
  return (
    <label>
      <Typography
        as='p'
        variant='b3'
        weight='medium'
        className={cn('text-base text-typo-normal-main', labelTextClasname)}
      >
        {children} {required && <span className='text-danger-normal'>*</span>}
      </Typography>
    </label>
  );
}
