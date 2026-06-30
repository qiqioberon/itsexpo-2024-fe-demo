import * as React from 'react';

import BaseEventModal from '@/app/whats-on/component/BaseEventModal';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function GrandShowModal() {
  return (
    <BaseEventModal event='grand-show'>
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
            src='/whats-on/event/modal/grand-show/PaperMobile.png'
            width={301}
            height={471}
            alt='paper'
            className='h-full w-full max-w-[777px] md:hidden'
          />
          <NextImage
            src='/whats-on/event/modal/grand-show/Paper.png'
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
                className='text-justify text-sm text-blue-500'
              >
                <b>Pada Grandshow pertama</b> yang ditampilkan pada Exhibition
                ini, kita menyajikan pertunjukan Fashion Show yang akan diberi
                tema Beyond The Technology yang mencampurkan unsur dari 3 wahana
                Exhibition yaitu Wahana teknologi, Wahana Budaya, serta Gelar
                Karya Mahasiswa. <br /> <br /> <b>Pada Grandshow kedua</b>, ITS
                EXPO akan mengajak Forum daerah terpilih untuk membuat
                pertunjukan dengan menampilkan unsur seni dari masing-masing
                daerah.
              </Typography>
            </div>
          </div>
        </section>
      </section>
    </BaseEventModal>
  );
}
