import * as React from 'react';

import BaseEventModal from '@/app/whats-on/component/BaseEventModal';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function ClosingModal() {
  return (
    <BaseEventModal event='closing'>
      <section className='relative z-10 mb-20 mt-24 md:mb-40 md:mt-56 lg:mb-20 lg:mt-36'>
        <NextImage
          src='/whats-on/event/modal/Plastic.png'
          width={173}
          height={93}
          alt='plastic'
          className='absolute right-1/2 top-[-3%] translate-x-1/2 max-md:w-[94px] max-md:-rotate-12 md:top-[-3%]'
        />
        <NextImage
          src='/closing-modal/chat-bubble.png'
          width={451}
          height={128}
          alt='chat-bubble'
          className='absolute right-1/2 top-[-10%] translate-x-1/2 max-md:top-[-8%] max-md:w-[247px]'
        />
        <NextImage
          src='/closing-modal/ribbon-mobile.png'
          width={155}
          height={121}
          alt='pink ribbon'
          className='absolute bottom-0 right-0 max-lg:w-[80px] max-md:max-w-[82px] md:hidden'
        />
        <NextImage
          src='/closing-modal/mobile-paper.png'
          width={283}
          height={581}
          alt='paper'
          className='h-full w-full max-w-[777px] md:hidden'
        />
        <NextImage
          src='/closing-modal/paper.png'
          width={777}
          height={486}
          alt='paper'
          className='w-full max-w-[777px] max-md:hidden'
        />
        <div className='absolute left-0 top-0 flex h-full w-full items-center justify-center'>
          <div className='flex max-w-[655px] -translate-x-6 rotate-2 flex-col items-center justify-center gap-4 max-lg:max-w-[530px] max-md:max-w-[320px] max-md:translate-x-0 max-md:pl-10 max-md:pr-14 lg:gap-8'>
            <Typography
              as='h1'
              variant='b2'
              weight='medium'
              className='text-justify text-[13px] text-blue-500'
            >
              Secara harfiah nama <b>&quot;Wijayakusuma&quot;</b> diartikan
              sebagai &quot;kebijaksanaan yang mekar seperti bunga,&quot;
              menggambarkan perjalanan transformasi dan pencerahan. Dalam teater
              ini, Wijayakusuma mencerminkan perjalanan seorang perempuan
              bernama Niskala yang berusaha menemukan dan memahami kekayaan
              budaya yang ada di Indonesia. Melalui Teater Wijayakusuma, kami
              akan membawa penonton dalam sebuah perjalanan menelusuri budaya
              Indonesia melalui kisah yang dihadirkan dalam bentuk drama musikal
              yang memukau sehingga dapat memperkenalkan kekayaan budaya
              Indonesia kepada penonton serta menginspirasi mereka untuk lebih
              melestarikan ragam budaya kita.
            </Typography>
          </div>
        </div>
      </section>
    </BaseEventModal>
  );
}
