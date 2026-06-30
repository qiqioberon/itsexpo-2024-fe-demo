'use client';

import { RowData, Table } from '@tanstack/react-table';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import * as React from 'react';

import Button from '@/components/buttons/Button';
import IconButton from '@/components/buttons/IconButton';
import { buildPaginationControl } from '@/lib/pagination';
import { cn } from '@/lib/utils';

type PaginationControlProps<T extends RowData> = {
  data: T[];
  table: Table<T>;
} & React.ComponentPropsWithoutRef<'div'>;

export default function PaginationControl<T extends RowData>({
  className,
  data,
  table,
  ...rest
}: PaginationControlProps<T>) {
  const currentPage = table.getState().pagination.pageIndex + 1;
  const pageCount = table.getPageCount();
  const paginationControl = buildPaginationControl(currentPage, pageCount);

  const handlePageControlClick = (page: string | number) => {
    if (page !== '...') {
      table.setPageIndex((page as number) - 1);
    }
  };

  return (
    <div
      className={cn('flex items-center justify-center gap-1', className)}
      {...rest}
    >
      <IconButton
        variant='info'
        appearance='light'
        size='small'
        disabled={!table.getCanPreviousPage()}
        onClick={() => handlePageControlClick(currentPage - 1)}
        className='size-8 rounded-full disabled:text-typo-normal-white'
        Icon={ChevronLeft}
        IconClassName='text-lg'
      />
      {paginationControl.map((page, index) => (
        <Button
          key={index}
          variant='info'
          appearance='light'
          size='small'
          className={cn(
            currentPage === page && 'bg-info-normal',
            'size-8 rounded-full',
          )}
          onClick={() => handlePageControlClick(page)}
        >
          {page}
        </Button>
      ))}
      <IconButton
        variant='info'
        appearance='light'
        size='small'
        disabled={
          !table.getCanNextPage() ||
          data.length < table.getState().pagination.pageSize
        }
        onClick={() => handlePageControlClick(currentPage + 1)}
        className='size-8 rounded-full disabled:text-typo-normal-white'
        Icon={ChevronRight}
        IconClassName='text-lg'
      />
    </div>
  );
}
