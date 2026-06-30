import * as React from 'react';

import BaseEventModal from '@/app/whats-on/component/BaseEventModal';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function GalaPremierModal() {
  return (
    <BaseEventModal event='gala-premiere'>
      <section className='relative z-10 mb-20 mt-24 md:mb-40 md:mt-56 lg:mb-20 lg:mt-36'>
        <NextImage
          src='/whats-on/event/galapremier-bubble-mobile.png'
          width={279}
          height={102}
          alt='chat-bubble'
          className='absolute right-1/2 top-[-13%] translate-x-1/2 max-md:w-[247px] md:hidden'
        />
        <NextImage
          src='/whats-on/event/galapremier-bubble.png'
          width={490}
          height={166}
          alt='chat-bubble'
          className='absolute right-1/2 top-[-15%] translate-x-1/2 max-md:hidden max-md:w-[247px]'
        />
        <NextImage
          src='/whats-on/event/galapremier-paper-mobile.png'
          width={350}
          height={704}
          alt='paper'
          className='h-full w-full max-w-[777px] md:hidden'
        />
        <NextImage
          src='/whats-on/event/galapremier-paper.png'
          width={795}
          height={504}
          alt='paper'
          className='w-full max-w-[777px] max-md:hidden'
        />
        <div className='absolute left-0 top-0 flex h-full w-full items-center justify-center'>
          <div className='flex max-w-[200px] rotate-2 flex-col items-center justify-center gap-4 md:max-w-[548px] lg:gap-8'>
            <Typography
              as='h1'
              variant='b1'
              weight='medium'
              className='text-justify text-sm leading-4 text-[#37419A]'
            >
              Memperkenalkan wajah baru ITS EXO 2024 dengan adanya ITS Rewind
              sebagai instrumen recap untuk mengenang momen bersejarah di ITS.
              Gala Premiere akan diisi dengan:
            </Typography>
            <div className='flex flex-col gap-[10px] md:grid md:grid-cols-3 md:gap-[13px]'>
              <div className='rounded-lg bg-green-100 p-1.5 text-center lg:p-4'>
                <Typography weight='bold' variant='b3'>
                  Penampilan YPAB
                </Typography>
                <Typography className='mt-1 md:mt-2'>
                  Penampilan pembuka di Gala Premiere untuk menunjukan bahwa
                  Semua Orang Bisa Berkarya.
                </Typography>
              </div>
              <div className='rounded-lg bg-purple-100 p-1.5 text-center lg:p-4'>
                <Typography weight='bold' variant='b3'>
                  Screening ITS REWIND
                </Typography>
                <Typography className='mt-1 md:mt-2'>
                  Pemutaran film ITS Rewind sebagai inti acara
                </Typography>
              </div>
              <div className='rounded-lg bg-lime-green-100 p-1.5 text-center lg:p-4'>
                <Typography weight='bold' variant='b3'>
                  Panel Diskusi
                </Typography>
                <Typography className='mt-1 md:mt-2'>
                  Sesi gelar wicara/talkshow dengan aktor utama film ITS Rewind,
                  script writer, dan PO ITS EXPO 2024.
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </section>
    </BaseEventModal>
  );
}
