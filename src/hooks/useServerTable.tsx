'use client';

import { PaginationState, SortingState } from '@tanstack/react-table';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import * as React from 'react';

import { buildPaginatedTableURL } from '@/lib/table';

type useServerTableProps<T extends object> = {
  pageSize?: number;
  sort?: {
    key: Extract<keyof T, string>;
    type: 'asc' | 'desc';
  };
};

export default function useServerTable<T extends object>({
  pageSize = 10,
  sort,
}: useServerTableProps<T> = {}) {
  const router = useRouter();
  const pathName = usePathname();
  const searchParams = useSearchParams();

  const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;
  const size = searchParams.get('per_page')
    ? Number(searchParams.get('per_page'))
    : pageSize;

  const [globalFilter, setGlobalFilter] = React.useState('');

  const [sorting, setSorting] = React.useState<SortingState>(
    sort
      ? [
          {
            id: sort.key,
            desc: sort.type === 'desc',
          },
        ]
      : [],
  );

  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: page - 1,
    pageSize: size,
  });

  React.useEffect(() => {
    const url = buildPaginatedTableURL({
      baseUrl: pathName,
      tableState: {
        globalFilter,
        pagination,
        sorting,
      },
    });
    router.replace(url);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagination.pageIndex, pagination.pageSize]);

  return {
    tableState: {
      globalFilter,
      pagination,
      sorting,
    },
    setTableState: {
      setGlobalFilter,
      setPagination,
      setSorting,
    },
  };
}
