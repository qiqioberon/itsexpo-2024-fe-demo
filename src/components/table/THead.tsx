import { flexRender, RowData, Table } from '@tanstack/react-table';
import { ChevronDown } from 'lucide-react';
import * as React from 'react';

import { TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

type THeadProps<T extends RowData> = {
  omitSort: boolean;
  table: Table<T>;
} & React.ComponentPropsWithoutRef<'div'>;

export default function THead<T extends RowData>({
  omitSort,
  table,
  className,
  ...rest
}: THeadProps<T>) {
  return (
    <TableHeader className={className} {...rest}>
      {table.getHeaderGroups().map((headerGroup) => (
        <TableRow key={headerGroup.id}>
          {headerGroup.headers.map((header) => (
            <TableHead
              key={header.id}
              scope='col'
              className={
                !omitSort && header.column.getCanSort() ? 'pl-4' : 'pl-[30px]'
              }
            >
              {header.isPlaceholder ? null : (
                <div
                  className={cn(
                    'relative flex items-center gap-2 py-1',
                    !omitSort &&
                      header.column.getCanSort() &&
                      'cursor-pointer select-none',
                  )}
                  onClick={
                    omitSort
                      ? () => null
                      : header.column.getToggleSortingHandler()
                  }
                >
                  <p>
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                  </p>
                  {!omitSort &&
                  header.column.getCanSort() &&
                  !header.column.getIsSorted() ? (
                    <ChevronDown className='fill-primary-600 group-hover:fill-typo-icons w-3 rotate-180' />
                  ) : (
                    {
                      asc: (
                        <ChevronDown className='fill-primary-600 w-3 rotate-180' />
                      ),
                      desc: <ChevronDown className='fill-primary-600 w-3' />,
                    }[header.column.getIsSorted() as string] ?? null
                  )}
                </div>
              )}
            </TableHead>
          ))}
        </TableRow>
      ))}
    </TableHeader>
  );
}
