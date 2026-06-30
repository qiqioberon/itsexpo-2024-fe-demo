import { RowData, Table } from '@tanstack/react-table';
import { Search, XCircle } from 'lucide-react';
import * as React from 'react';

import { cn } from '@/lib/utils';

type FilterProps<T extends RowData> = {
  table: Table<T>;
} & React.ComponentPropsWithoutRef<'div'>;

const DEBOUNCE_MS = 300;

export default function Filter<T extends RowData>({
  table,
  className,
  ...rest
}: FilterProps<T>) {
  const [filter, setFilter] = React.useState<string>('');

  const handleClearFilter = () => {
    table.setGlobalFilter('');
    setFilter('');
  };

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      table.setGlobalFilter(filter);
    }, DEBOUNCE_MS);

    return () => clearTimeout(timeout);
  }, [filter, table]);

  return (
    <div className={cn('relative mt-1 self-start', className)} {...rest}>
      <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3'>
        <Search className='size-6 text-grey-purple-800' />
      </div>

      <input
        type='text'
        value={filter ?? ''}
        onChange={(e) => setFilter(e.target.value)}
        placeholder='Search...'
        className={cn(
          'h-full w-full rounded-lg border-2 border-grey-purple-800 px-10 py-2 caret-info-active',
          'bg-grey-purple-100 text-sm',
          'focus:outline-2 focus:outline-info-active focus:ring-inset',
          'placeholder:font-regular placeholder:font-helvetica placeholder:text-sm placeholder:text-typo-normal-secondary',
          'text-typo-normal-main',
        )}
      />

      {table.getState().globalFilter !== '' && (
        <div className='absolute inset-y-0 right-0 flex items-center pr-2'>
          <button type='button' onClick={handleClearFilter} className='p-1'>
            <XCircle className='size-4 text-grey-purple-700' />
          </button>
        </div>
      )}
    </div>
  );
}
