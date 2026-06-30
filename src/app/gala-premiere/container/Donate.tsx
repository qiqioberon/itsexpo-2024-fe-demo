import { ChevronsRight } from 'lucide-react';

import ButtonLink from '@/components/links/ButtonLink';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function Donate() {
  return (
    <div className='relative flex min-h-full items-center justify-center overflow-hidden bg-gradient-to-b from-light-purple-active to-light-blue-500 px-10 py-44 md:py-60 lg:px-20'>
      <div>
        <NextImage
          src='/gala-premier/donate-awan-atas.png'
          width={495}
          height={341}
          alt='awan'
          className='absolute right-[5%] top-[3%] flex justify-end max-md:w-1/2'
        />
        <NextImage
          src='/gala-premier/donate-bunga-besar.png'
          width={365}
          height={365}
          alt='bunga'
          className='absolute right-[-5%] top-[3%] z-20 flex w-1/4 justify-end'
        />
        <NextImage
          src='/gala-premier/donate-awan-bawah.png'
          width={490}
          height={340}
          alt='awan'
          className='absolute bottom-0 left-0 max-md:w-1/2'
        />
      </div>
      <div className='relative z-10 flex max-w-[1100px] items-center justify-center rounded-lg bg-light-blue-700 p-2 md:p-8'>
        <div className='rounded-lg border border-dashed border-typo-normal-main border-opacity-40 p-2 md:p-8'>
          <Typography
            variant='h2'
            className='text-center text-typo-normal-white'
          >
            Mari bersama berbagi! Donasikan rezeki Anda untuk{' '}
            <span className='font-semibold'>
              Yayasan Pendidikan Anak Buta (YPAB)
            </span>
            , karena setiap Rupiah yang Anda berikan sangat berarti bagi mereka!
          </Typography>
        </div>
        <NextImage
          src='/gala-premier/donate-typo.png'
          width={750}
          height={225}
          alt='typo'
          className='absolute -left-5 -translate-y-20 max-md:w-3/5 md:w-3/4 md:-translate-y-44'
        />
        <NextImage
          src='/gala-premier/donate-kupu.png'
          width={325}
          height={294}
          alt='butterfly'
          className='absolute -bottom-5 -left-5 z-20 w-1/5 lg:-bottom-16 lg:-left-16 xl:-bottom-20 xl:-left-24 2xl:-bottom-24 2xl:-left-24'
        />
        <ButtonLink
          href='http://its.id/m/DonationITEX2024'
          rightIcon={ChevronsRight}
          rightIconClassName='md:text-5xl'
          size='large'
          className='absolute -bottom-4 -right-7 z-20 bg-light-blue-900 text-5xl max-md:px-2 max-md:py-1 lg:-bottom-5 lg:-right-10'
        >
          <Typography
            variant='h2'
            font='Helvetica'
            className='text-base text-typo-normal-white'
          >
            Donasi Sekarang
          </Typography>
        </ButtonLink>
      </div>
    </div>
  );
}
