import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as React from 'react';
import { get, RegisterOptions, useFormContext } from 'react-hook-form';

import ErrorMessage from '@/components/form/ErrorMessage';
import HelperText from '@/components/form/HelperText';
import Typography from '@/components/Typography';
import { Checkbox as CustomCheckbox } from '@/components/ui/checkbox';
import { CheckboxVariant } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

export type CheckboxProps = {
  /** Input label */
  label: string;
  name: string;
  /** Add value only if you're using grouped checkbox, omit value if using a single checkbox */
  value?: string | number;
  /** Small text below input, useful for additional information */
  helperText?: React.ReactNode;
  helperTextClassName?: string;
  /** Disable error style (not disabling error validation) */
  hideError?: boolean;
  /** Manual validation using RHF, it is encouraged to use yup resolver instead */
  validation?: RegisterOptions;
  variant?: (typeof CheckboxVariant)[number];
} & React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>;

export default function Checkbox({
  label,
  name,
  value,
  helperText,
  helperTextClassName,
  hideError = false,
  validation,
  disabled,
  variant = 'default',
  ...rest
}: CheckboxProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = get(errors, name);

  return (
    <div>
      <div className='flex gap-2'>
        <CustomCheckbox
          {...register(name, validation)}
          id={`${name}_${value}`}
          value={value}
          disabled={disabled}
          variant={variant}
          aria-describedby={name}
          {...rest}
        />
        <div className='flex flex-col gap-1'>
          <Typography
            className={cn(
              'font-semibold text-typo-normal-main',
              disabled && 'cursor-not-allowed',
            )}
            as='label'
            htmlFor={`${name}_${value}`}
            variant='l3'
          >
            {label}
          </Typography>
          {!hideError && error && <ErrorMessage>{error.message}</ErrorMessage>}
          {helperText && (
            <HelperText helperTextClassName={helperTextClassName}>
              {helperText}
            </HelperText>
          )}
        </div>
      </div>
    </div>
  );
}
