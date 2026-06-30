import * as React from 'react';

import BaseEventModal from '@/app/whats-on/component/BaseEventModal';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function GrandOpeningModal() {
  return (
    <BaseEventModal event='grand-opening'>
      <section className='relative flex w-full items-center justify-center overflow-hidden rounded-3xl lg:rounded-[32px]'>
        <section className='relative z-10'>
          <NextImage
            src='/whats-on/event/modal/Plastic.png'
            width={173}
            height={93}
            alt='plastic'
            className='absolute right-1/2 top-0 translate-x-1/2 max-md:w-[95px]'
          />
          <NextImage
            src='/whats-on/event/modal/PinkRibbon.png'
            width={155}
            height={121}
            alt='pink ribbon'
            className='absolute bottom-0 right-0 max-lg:w-[80px] max-md:max-w-[82px]'
          />
          <NextImage
            src='/whats-on/event/modal/grand-opening/mobilePaper.png'
            width={283}
            height={581}
            alt='paper'
            className='h-full w-full max-w-[777px] md:hidden'
          />
          <NextImage
            src='/whats-on/event/modal/grand-opening/Paper.png'
            width={777}
            height={486}
            alt='paper'
            className='w-full max-w-[777px] max-md:hidden'
          />
          <div className='absolute left-0 top-0 flex h-full w-full items-center justify-center'>
            <div className='flex max-w-[548px] rotate-2 flex-col items-center justify-center gap-4 p-4 max-md:pl-10 max-md:pr-14 lg:gap-8'>
              <Typography
                as='h1'
                variant='b1'
                weight='medium'
                className='text-justify text-sm leading-4 text-blue-500'
              >
                Serangkaian kegiatan pembuka ITS EXPO 2024 yang bertujuan untuk
                memperkenalkan ITS dari aspek seni dan budaya nusantara melalui
                busana, tarian, dan sebagainya. Grand Opening akan diisi dengan:
              </Typography>
              <div className='flex gap-[10px] max-md:flex-col md:gap-5'>
                <div className='flex flex-col items-end gap-[10px] md:gap-3'>
                  <div className='rounded-lg bg-green-100 px-2 py-[14px] max-md:w-full md:max-w-fit md:px-6'>
                    <Typography
                      as='h1'
                      variant='b5'
                      weight='bold'
                      className='text-center text-[10px] leading-[14px] text-blue-700'
                    >
                      Tarian Pembuka
                    </Typography>
                  </div>
                  <div className='rounded-lg bg-green-100 px-2 py-[14px] max-md:w-full md:px-6'>
                    <Typography
                      as='h1'
                      variant='b5'
                      weight='bold'
                      className='text-center text-[10px] leading-[14px] text-blue-700'
                    >
                      Simbolis Pembukaan Acara
                    </Typography>
                  </div>
                </div>
                <div className='flex flex-col gap-[10px] md:gap-3'>
                  <div className='rounded-lg bg-green-100 px-2 py-[14px] max-md:w-full md:max-w-fit md:px-6'>
                    <Typography
                      as='h1'
                      variant='b5'
                      weight='bold'
                      className='text-center text-[10px] leading-[14px] text-blue-700'
                    >
                      Showcase Baju Adat
                    </Typography>
                  </div>
                  <div className='rounded-lg bg-green-100 px-2 py-[14px] max-md:w-full md:px-6'>
                    <Typography
                      as='h1'
                      variant='b5'
                      weight='bold'
                      className='text-center text-[10px] leading-[14px] text-blue-700'
                    >
                      Penampilan Reog Ponorogo
                    </Typography>
                  </div>
                </div>
              </div>
              <Typography
                as='h1'
                variant='b3'
                weight='medium'
                className='text-justify text-xs text-blue-500'
              >
                Grand Opening ITS EXPO 2024 akan melibatkan UKM dan Forda pada
                dua acara awal serta mengundang birokrasi & tamu undangan
                lainnya untuk hadir.
              </Typography>
            </div>
          </div>
        </section>
      </section>
    </BaseEventModal>
  );
}
