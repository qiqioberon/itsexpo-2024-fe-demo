import { ColumnDef } from '@tanstack/react-table';
import { ArrowLeft } from 'lucide-react';
import * as React from 'react';
import { useFormContext } from 'react-hook-form';

import NextImage from '@/components/NextImage';
import StaticTable from '@/components/table/StaticTable';
import Typography from '@/components/Typography';

type AnggotaDataType = {
  nama: string;
  ktm: string;
  departemen: string;
  posisi: string;
};
export default function Review({
  currentPage,
  setCurrentPage,
}: {
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}) {
  const { getValues } = useFormContext();

  const formData = getValues();

  const AnggotaData = (formData.items || []).map((item: { id: string }) => {
    const ktmField = formData[`ktm_${item.id}`];
    return {
      nrp: formData[`nrp_${item.id}`],
      nama: formData[`fullname_${item.id}`],
      ktm: ktmField && ktmField[0] ? ktmField[0].path : 'File not uploaded',
      departemen: formData[`departemen_${item.id}`],
      posisi: formData[`position_${item.id}`],
    };
  });

  const columnsStaticTable: ColumnDef<AnggotaDataType>[] = [
    {
      header: 'NRP',
      accessorKey: 'nrp',
    },
    {
      header: 'Nama',
      accessorKey: 'nama',
    },
    {
      header: 'KTM',
      accessorKey: 'ktm',
    },
    {
      header: 'Departemen',
      accessorKey: 'departemen',
    },
    {
      header: 'Posisi',
      accessorKey: 'posisi',
    },
  ];

  return (
    <div className='relative flex h-full flex-col gap-10'>
      <Typography
        variant='h2'
        weight='bold'
        font='Helvetica'
        className='text-center text-[36px] text-typo-normal-main'
      >
        Review
      </Typography>
      <div className='rounded-[6px] bg-white'>
        <div className='w-full border-b-[0.76px] border-typo-normal-secondary py-6'>
          <Typography
            variant='t1'
            weight='bold'
            font='Helvetica'
            className='text-center text-[18px] text-typo-colorful-pink'
          >
            Review
          </Typography>
        </div>
        <div className='flex h-full w-full gap-2 px-[18px] py-6 max-md:flex-col-reverse'>
          <div className='flex h-full flex-none flex-col gap-2 md:w-1/2'>
            <Typography
              variant='t2'
              weight='bold'
              font='Helvetica'
              className='text-typo-normal-main'
            >
              Nama Band
            </Typography>
            <Typography
              variant='t1'
              weight='medium'
              font='Helvetica'
              className='text-typo-colorful-pink'
            >
              {formData.band_name}
            </Typography>
            <Typography
              variant='t2'
              weight='bold'
              font='Helvetica'
              className='text-typo-normal-main'
            >
              Kontak
            </Typography>
            <Typography
              variant='t2'
              weight='medium'
              font='Helvetica'
              className='text-typo-normal-main'
            >
              {formData.contact_name}
            </Typography>
            <Typography
              variant='b4'
              weight='medium'
              font='Helvetica'
              className='-mt-2 text-[#747474] max-md:text-[12px]'
            >
              {formData.contact_phone} / {formData.email}
            </Typography>
          </div>
          <div className='h-full overflow-hidden rounded-lg md:w-1/2'>
            <NextImage
              serverStaticImg
              src={
                formData.band_picture
                  ? formData.band_picture[0].preview
                  : '/gigs/register/fotoband.png'
              }
              alt='Foto'
              width={1440}
              height={135}
              className='h-full w-full'
            />
          </div>
        </div>
        <div className='px-[18px] pb-6'>
          <Typography
            variant='t2'
            weight='bold'
            font='Helvetica'
            className='text-typo-normal-main'
          >
            Anggota
          </Typography>
          <StaticTable
            data={AnggotaData}
            columns={columnsStaticTable}
            className='mt-4'
          />
        </div>
      </div>
      <div
        className='absolute left-0 top-0 rounded-full bg-success-light p-2 text-base text-typo-colorful-green hover:cursor-pointer md:left-10 md:p-3 md:text-xl'
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        <ArrowLeft />
      </div>
    </div>
  );
}
