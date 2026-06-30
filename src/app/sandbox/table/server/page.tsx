'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { ColumnDef } from '@tanstack/react-table';

import { RecipeType } from '@/app/api/data/recipes';
import ServerTable from '@/components/table/ServerTable';
import Typography from '@/components/Typography';
import useServerTable from '@/hooks/useServerTable';
import { mockQuery } from '@/lib/api-mock';
import { buildPaginatedTableURL } from '@/lib/table';
import { PaginatedApiResponse } from '@/types/api';

export default function TableDemo() {
  const { tableState, setTableState } = useServerTable<RecipeType>();

  const columnsServerTable: ColumnDef<RecipeType>[] = [
    {
      header: 'No',
      cell: (cell) => (
        <div className='text-center'>
          {tableState.pagination.pageIndex * tableState.pagination.pageSize +
            (cell.row.index + 1)}
        </div>
      ),
    },
    {
      header: 'Name',
      accessorKey: 'name',
    },
    {
      header: 'Cuisine',
      accessorKey: 'cuisine',
    },
    {
      header: 'Difficulty',
      accessorKey: 'difficulty',
    },
    {
      header: 'Serving Size',
      accessorKey: 'servings',
    },
    {
      header: 'Tags',
      cell: (cell) => cell.row.original.tags.join(', '),
    },
  ];

  const url = buildPaginatedTableURL({
    baseUrl: '/recipes',
    tableState,
  });

  const { data: recipesData, isLoading } = useQuery<
    PaginatedApiResponse<RecipeType[]>
  >({
    queryKey: [url],
    queryFn: mockQuery,
    placeholderData: keepPreviousData,
    refetchOnWindowFocus: false,
  });

  return (
    <section className='mx-auto my-24 flex w-10/12 flex-col'>
      <Typography variant='h2' weight='semibold'>
        Server Table
      </Typography>
      <ServerTable
        columns={columnsServerTable}
        data={recipesData?.data || []}
        isLoading={isLoading}
        meta={recipesData?.meta}
        tableState={tableState}
        setTableState={setTableState}
        withFilter
        className='mt-4'
      />
    </section>
  );
}
