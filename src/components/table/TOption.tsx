'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';

type TOptionProps = {
  children: React.ReactNode;
  placeholder?: string;
  value: string | number | readonly string[] | undefined;
  onChange: React.ChangeEventHandler<HTMLSelectElement>;
};

export default function TOption({
  children,
  placeholder,
  onChange,
  value,
}: TOptionProps) {
  return (
    <select
      className={cn(
        'block rounded-full pl-2.5 text-base font-semibold text-info-active',
        'border-none outline-none focus:border-none focus:outline-none focus:ring-0',
        'h-8 items-center py-0',
        'focus-visible:ring focus-visible:ring-blue-500',
        'active:bg-blue-500 disabled:bg-grey-purple-200',
      )}
      value={value}
      onChange={onChange}
    >
      {placeholder && (
        <option value='' disabled hidden>
          {placeholder}
        </option>
      )}
      {children}
    </select>
  );
}
