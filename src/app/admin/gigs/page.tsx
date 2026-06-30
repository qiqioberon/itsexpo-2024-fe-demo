'use client';
import 'moment/locale/id';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { ColumnDef } from '@tanstack/react-table';
import moment from 'moment';

import withAuth from '@/components/hoc/withAuth';
import UnstyledLink from '@/components/links/UnstyledLink';
import NextImage from '@/components/NextImage';
import ServerTable from '@/components/table/ServerTable';
import Typography from '@/components/Typography';
import useServerTable from '@/hooks/useServerTable';
import Layout from '@/layouts/Layout';
import { buildPaginatedTableURL } from '@/lib/table';
import { PaginatedApiResponse } from '@/types/api';
import { AdminGIGSColumn } from '@/types/entities/admin';

export default withAuth(DashboardAdminGIGSPage, ['admin']);
function DashboardAdminGIGSPage() {
  const { tableState, setTableState } = useServerTable<AdminGIGSColumn>();

  const columnsServerTable: ColumnDef<AdminGIGSColumn>[] = [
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
      header: 'Nama Band',
      accessorKey: 'band_name',
    },
    {
      header: 'Nama Kontak',
      accessorKey: 'contact_name',
    },
    {
      header: 'No. HP Kontak',
      accessorKey: 'contact_phone',
    },
    {
      header: 'Tanggal Pendaftaran',
      accessorKey: 'registration_date',
      cell: (cell) => {
        moment.locale('id');
        return moment(cell.getValue() as string).format('DD MMMM YYYY');
      },
    },
    {
      header: 'Details',
      accessorKey: 'id',
      cell: (cell) => (
        <UnstyledLink
          href={`/admin/gigs/${cell.getValue()}`}
          className='text-info-normal underline underline-offset-2 hover:text-info-hover active:text-info-active'
        >
          See Details
        </UnstyledLink>
      ),
    },
  ];

  const url = buildPaginatedTableURL({
    baseUrl: '/gigs',
    tableState,
  });

  const { data, isLoading } = useQuery<PaginatedApiResponse<AdminGIGSColumn[]>>(
    {
      queryKey: [url],
      placeholderData: keepPreviousData,
      refetchOnWindowFocus: false,
    },
  );

  return (
    <Layout withNavbar>
      <div className='relative flex h-full min-h-screen w-full bg-gradient-to-bl from-[#F0F4CE] to-[#D8ECF0]'>
        <div>
          <NextImage
            src='/admin/gigs/ellipse.png'
            width={1032}
            height={681}
            alt='ellipse'
            className='absolute bottom-0 right-0 flex justify-end md:w-[70%]'
          />
          <NextImage
            src='/admin/gigs/plastic.png'
            width={1440}
            height={941}
            alt='texture'
            className='absolute h-full w-full'
            imgClassName='w-full h-full'
            priority
          />
          <NextImage
            src='/admin/gigs/cloud-kanan.png'
            width={386}
            height={323}
            alt='cloud'
            className='absolute right-0 top-[10%] flex w-[50%] justify-end md:top-[5%] md:w-[70%]'
          />
          <NextImage
            src='/admin/gigs/cloud-kiri.png'
            width={592}
            height={525}
            alt='cloud'
            className='absolute bottom-[10%] left-0 w-[60%]'
          />
        </div>
        <div className='z-10 mx-auto my-14 flex w-10/12 flex-col'>
          <Typography variant='h4' weight='bold'>
            Pendaftaran GIGS
          </Typography>
          <ServerTable
            columns={columnsServerTable}
            data={data?.data || []}
            isLoading={isLoading}
            meta={data?.meta}
            tableState={tableState}
            setTableState={setTableState}
            withFilter
            className='mt-4'
          />
        </div>
      </div>
    </Layout>
  );
}
