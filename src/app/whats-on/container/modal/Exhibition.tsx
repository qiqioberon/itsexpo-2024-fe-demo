import * as React from 'react';

import BaseEventModal from '@/app/whats-on/component/BaseEventModal';
import ButtonLink from '@/components/links/ButtonLink';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function ExhibitionModal() {
  return (
    <BaseEventModal event='exhibition'>
      <section className='relative flex w-full items-center justify-center overflow-hidden rounded-3xl lg:rounded-[32px]'>
        <section className='relative z-10'>
          <NextImage
            src='/whats-on/exhibition/sticker.png'
            width={173}
            height={93}
            alt='sticker'
            className='absolute right-1/2 top-0 translate-x-1/2 max-md:w-[95px]'
          />
          <NextImage
            src='/whats-on/exhibition/ribbon.png'
            width={155}
            height={121}
            alt='ribbon'
            className='absolute bottom-4 right-12 max-lg:w-[120px] max-md:bottom-0 max-md:right-6 max-md:max-w-[82px]'
          />
          <NextImage
            src='/whats-on/exhibition/bgmobile.png'
            width={283}
            height={581}
            alt='paper'
            className='h-full w-full max-w-[777px] md:hidden'
          />
          <NextImage
            src='/whats-on/exhibition/background.png'
            width={777}
            height={486}
            alt='paper'
            className='w-full max-w-[777px] max-md:hidden'
          />
          <div className='absolute left-0 top-0 flex h-full w-full items-center justify-center'>
            <div className='flex max-w-[548px] rotate-2 flex-col items-center justify-center gap-4 max-md:pl-10 max-md:pr-14 md:mr-12 md:mt-12 lg:gap-8'>
              <Typography
                as='h1'
                variant='b1'
                weight='medium'
                className='text-justify text-sm leading-4 text-[#37419A]'
              >
                Gelaran pameran karya dan teknologi yang dibalut dengan
                exhibition dan show oleh komunitas internal maupun eksternal
                ITS. Pertunjukan yang disuguhkan meliputi wahana seni, budaya,
                dan teknologi, serta memamerkan hasil karya inovasi mahasiswa
                ITS. Nantinya pengunjung akan disuguhi pengalaman interaktif
                melalui berbagai wahana yang telah disiapkan. Setiap wahana
                dirancang untuk mengedukasi dan menginspirasi, sekaligus
                menunjukkan keunggulan dan kreativitas berbagai komunitas.
                Wahana Exhibition yang akan ada di ITS EXPO 2024 antara lain:
              </Typography>
              <div className='flex flex-col gap-[10px] max-md:flex-col md:gap-[13px]'>
                <div className='flex items-center gap-[10px] max-md:flex-col md:ml-10 md:gap-[21px]'>
                  <ButtonLink
                    href='/'
                    variant='success'
                    className='rounded-lg bg-green-100 px-2 py-[14px] max-md:max-h-[35px] max-md:w-full md:max-w-fit md:px-6'
                  >
                    <Typography
                      as='h1'
                      variant='b5'
                      weight='bold'
                      className='text-center text-[10px] leading-[14px] text-blue-700'
                    >
                      Wahana Seni
                    </Typography>
                  </ButtonLink>
                  <ButtonLink
                    href='/'
                    variant='success'
                    className='rounded-lg bg-green-100 px-2 py-[14px] max-md:max-h-[35px] max-md:w-full md:max-w-fit md:px-6'
                  >
                    <Typography
                      as='h1'
                      variant='b5'
                      weight='bold'
                      className='text-center text-[10px] leading-[14px] text-blue-700'
                    >
                      Wahana Budaya
                    </Typography>
                  </ButtonLink>
                </div>
                <div className='max-md:flex-col md:gap-[21px]'>
                  <div className='max-md:space-y-[10px] md:space-x-[21px]'>
                    <ButtonLink
                      href='/'
                      variant='success'
                      className='rounded-lg bg-green-100 px-2 py-[14px] max-md:max-h-[35px] max-md:w-full md:max-w-fit md:px-6'
                    >
                      <Typography
                        as='h1'
                        variant='b5'
                        weight='bold'
                        className='text-center text-[10px] leading-[14px] text-blue-700'
                      >
                        Gelar Karya Mahasiswa
                      </Typography>
                    </ButtonLink>
                    <ButtonLink
                      href='/'
                      variant='success'
                      className='rounded-lg bg-green-100 px-2 py-[14px] max-md:max-h-[35px] max-md:w-full md:max-w-fit md:px-6'
                    >
                      <Typography
                        as='h1'
                        variant='b5'
                        weight='bold'
                        className='text-center text-[10px] leading-[14px] text-blue-700'
                      >
                        Wahana Teknologi
                      </Typography>
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>
    </BaseEventModal>
  );
}
