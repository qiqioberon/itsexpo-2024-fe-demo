import * as React from 'react';

import BaseEventModal from '@/app/whats-on/component/BaseEventModal';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function PreEvent2Modal() {
  return (
    <BaseEventModal event='pre-event-2'>
      <section className='my-20 flex items-center justify-center'>
        <div className='relative flex w-[90%] items-center justify-center max-[350px]:w-full md:w-full lg:w-[80%] xl:w-[70%] 2xl:w-[60%]'>
          <NextImage
            src='/whats-on/pre-event-2/pita.png'
            width={310}
            height={242}
            alt='texture'
            className='absolute bottom-0 right-0 z-20 w-[40%] md:w-[20%]'
          />

          <div className='absolute inset-x-0 -top-8 z-30 mx-auto flex w-[90%] items-center justify-center md:-top-16 md:w-[60%]'>
            <NextImage
              src='/whats-on/pre-event-2/chat.png'
              width={924}
              height={276}
              alt='texture'
              className='w-full'
            />

            <Typography
              font='Helvetica'
              variant='b2'
              className='absolute mb-6 mr-3 w-[80%] text-center text-sm text-tomato-green-500 md:mb-10'
            >
              Serenade of the Wild: Exploring the Artistic Tapestry of ITS EXPO
            </Typography>
          </div>

          <NextImage
            src='/whats-on/pre-event-2/board.png'
            width={1591}
            height={1008}
            alt='texture'
            className='hidden w-full md:block'
          />
          <NextImage
            src='/whats-on/pre-event-2/board-mobile.png'
            width={600}
            height={1176}
            alt='texture'
            className='w-full md:hidden'
          />

          <div className='absolute mr-3 flex rotate-2 flex-col items-center justify-center space-y-3 md:mr-6 md:space-y-3 lg:mb-2'>
            <Typography
              font='Helvetica'
              variant='b2'
              className='w-[60%] text-justify text-xs text-blue-500 md:w-[70%]'
            >
              Menghadirkan suasana perjalanan eksplorasi yang mendalam melalui
              keindahan alaman dan ekspresi seni ITS EXPO. Memperkenalkan ITS
              EXPO sebagai wadah yang menghubungkan bentuk seni. Pre Event 2
              akan diisi dengan:
            </Typography>

            <div className='relative flex w-full flex-col items-center justify-between gap-3 md:w-[75%] md:flex-row md:items-stretch'>
              <div className='w-[60%] rounded-xl bg-green-100 p-4 py-3 md:w-[50%] md:py-4'>
                <Typography
                  font='Helvetica'
                  variant='b4'
                  className='text-center text-xs font-bold'
                >
                  Live Painting
                </Typography>
                <Typography
                  font='Helvetica'
                  variant='b5'
                  className='text-center text-xs'
                >
                  Acara yang menampilkan art show dari seniman lukis yang
                  dibalut dengan puisi.
                </Typography>
              </div>

              <div className='w-[60%] rounded-xl bg-purple-100 p-4 py-3 md:w-[50%] md:py-4'>
                <Typography
                  font='Helvetica'
                  variant='b4'
                  className='text-center text-xs font-bold'
                >
                  Workshop
                </Typography>
                <Typography
                  font='Helvetica'
                  variant='b5'
                  className='text-center text-xs'
                >
                  Kegiatan interaktif pembuatan karya yang apat dilakukan oleh
                  peserta. Peserta dapat membawa pulang karyanya. Menghadirknan
                  kesempatan bagi peserta untuk terlibat aktif dalam kegiatan
                  kreatif secara langsung.
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </section>
    </BaseEventModal>
  );
}
