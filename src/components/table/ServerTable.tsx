import {
  ColumnDef,
  getCoreRowModel,
  PaginationState,
  SortingState,
  useReactTable,
} from '@tanstack/react-table';
import * as React from 'react';

import Filter from '@/components/table/Filter';
import PaginationControl from '@/components/table/PaginationControl';
import TBody from '@/components/table/TBody';
import THead from '@/components/table/THead';
import TOption from '@/components/table/TOption';
import Typography from '@/components/Typography';
import { Table } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { PaginatedApiResponse } from '@/types/api';

export type ServerTableState = {
  globalFilter: string;
  pagination: PaginationState;
  sorting: SortingState;
};

type SetServerTableState = {
  setGlobalFilter: React.Dispatch<React.SetStateAction<string>>;
  setPagination: React.Dispatch<React.SetStateAction<PaginationState>>;
  setSorting: React.Dispatch<React.SetStateAction<SortingState>>;
};

type ServerTableProps<T extends object> = {
  columns: ColumnDef<T>[];
  data: T[];
  header?: React.ReactNode;
  isLoading: boolean;
  meta: PaginatedApiResponse<T>['meta'] | undefined;
  tableState: ServerTableState;
  setTableState: SetServerTableState;
  omitSort?: boolean;
  withFilter?: boolean;
} & React.ComponentPropsWithoutRef<'div'>;

export default function ServerTable<T extends object>({
  className,
  columns,
  data,
  header: Header,
  isLoading,
  meta,
  tableState,
  setTableState,
  omitSort = false,
  withFilter = false,
  ...rest
}: ServerTableProps<T>) {
  const table = useReactTable({
    data,
    columns,
    pageCount: meta?.max_page,
    state: {
      ...tableState,
    },
    defaultColumn: {
      minSize: 0,
      size: 0,
    },
    onGlobalFilterChange: setTableState.setGlobalFilter,
    onPaginationChange: setTableState.setPagination,
    onSortingChange: setTableState.setSorting,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
  });

  return (
    <div className={cn('flex flex-col', className)} {...rest}>
      <div
        className={cn(
          'flex flex-col items-center gap-3 sm:flex-row',
          withFilter ? 'sm:justify-between' : 'sm:justify-end',
        )}
      >
        {withFilter && <Filter table={table} />}
        {Header}
      </div>
      <Table className='mt-6'>
        <THead omitSort={omitSort} table={table} />
        <TBody table={table} isLoading={isLoading} />
      </Table>

      <div className='mt-6 flex flex-col items-start justify-between gap-3 md:flex-row md:items-center'>
        <Typography
          variant='t2'
          weight='medium'
          className='order-last text-grey-purple-800 md:order-first'
        >
          {data.length} of {meta?.count} item
          {meta?.count && meta.count > 1 ? 's' : ''}
        </Typography>
        <PaginationControl data={data} table={table} />
        <div className='flex items-center gap-3'>
          <Typography
            variant='t2'
            weight='medium'
            className='block h-fit text-grey-purple-800'
          >
            Show
          </Typography>
          <TOption
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
          >
            {[5, 10, 25, 50, 100, 200, 500].map((page) => (
              <option key={page} value={page}>
                {page} rows
              </option>
            ))}
          </TOption>
        </div>
      </div>
    </div>
  );
}
