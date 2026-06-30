'use client';

import * as React from 'react';

import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function Description() {
  return (
    <section
      id='description'
      className='relative flex min-h-[800px] w-full flex-col items-center justify-center bg-gradient-to-b from-light-blue-400 to-purple-400 py-24 md:min-h-[1024px]'
    >
      <div
        className='relative z-50 flex h-fit max-w-[350px] flex-col items-center justify-center md:max-w-[600px] lg:max-w-[800px]'
        data-aos='fade-up'
        data-aos-duration='500'
        data-aos-anchor='#description'
      >
        <NextImage
          src='/main-event/description/menu.png'
          width={891}
          height={367}
          alt='Menu'
          className='relative z-20 w-full max-lg:hidden'
          imgClassName='w-full h-full'
        />
        <NextImage
          src='/main-event/description/menu-mobile.png'
          width={291}
          height={154}
          alt='menu mobile'
          className='relative z-20 w-full lg:hidden'
          imgClassName='w-full h-full'
        />

        <Typography
          variant='b1'
          weight='bold'
          className='relative z-30 w-5/6 -translate-x-2 -translate-y-[120%] text-left text-xs text-typo-colorful-blue md:-translate-x-4 md:-translate-y-[135%] lg:-translate-y-[150%]'
        >
          Main Event ITS EXPO 2024 merupakan puncak acara dari ITS EXPO 2024.
          Pada kegiatan ini terdiri dari berbagai macam event yang
          mengkolaborasikan 3 unsur utama ITS EXPO yaitu Seni, Ilmu dan Budaya.
          Rangkaian Main Event ITS EXPO 2024 terdiri dari acara Grand Opening,
          Exhibition dan Grand Show.
        </Typography>

        <NextImage
          src='/main-event/description/title.png'
          width={469}
          height={227}
          alt='title'
          className='absolute left-0 top-0 z-20 w-3/4 -translate-y-3/4 lg:-translate-x-1/4 lg:-translate-y-1/2'
          imgClassName='w-full h-full'
        />

        <NextImage
          src='/main-event/description/flower-top-right.png'
          width={469}
          height={227}
          alt='flower top right'
          className='absolute right-0 top-0 z-10 w-2/5 -translate-y-full lg:w-1/2 lg:-translate-y-3/4'
          imgClassName='w-full h-full'
        />

        <NextImage
          src='/main-event/description/flower-bottom-left-mobile.png'
          width={160}
          height={118}
          alt='flower bottom left mobile'
          className='absolute bottom-0 left-0 z-20 w-2/5 -translate-x-1/4 -translate-y-1/2 lg:hidden'
          imgClassName='w-full h-full'
        />
        <NextImage
          src='/main-event/description/flower-bottom-left.png'
          width={453}
          height={462}
          alt='flower bottom left'
          className='absolute bottom-0 left-0 z-20 w-1/2 -translate-x-2/3 max-lg:hidden'
          imgClassName='w-full h-full'
        />

        <NextImage
          src='/main-event/description/ribbons.png'
          width={469}
          height={227}
          alt='ribbons'
          className='absolute bottom-0 right-0 z-20 w-2/5 -translate-y-full translate-x-1/4 md:-translate-y-3/4 lg:w-1/2 lg:translate-y-0'
          imgClassName='w-full h-full'
        />
      </div>

      <NextImage
        src='/main-event/description/texture.png'
        alt='Texture'
        width={1440}
        height={1024}
        className='absolute left-0 top-0 z-0 h-full w-full'
        imgClassName='w-full h-full'
        priority
      />

      <NextImage
        src='/main-event/description/star.png'
        width={194}
        height={288}
        alt='star'
        className='absolute bottom-1/2 right-0 z-20 w-1/6'
        imgClassName='w-full h-full'
        data-aos='fade-left'
        data-aos-duration='500'
        data-aos-anchor='#description'
      />

      <NextImage
        src='/main-event/description/cloud-top-left.png'
        alt='Awan'
        width={672}
        height={312}
        className='absolute left-0 top-12 z-10 max-md:hidden'
        data-aos='fade-down-right'
        data-aos-duration='500'
        data-aos-anchor='#description'
      />

      <NextImage
        src='/main-event/description/cloud-bottom-left.png'
        alt='Awan'
        width={706}
        height={484}
        className='absolute bottom-2 left-0 z-10 max-md:hidden'
        data-aos='fade-up-right'
        data-aos-duration='500'
        data-aos-anchor='#description'
      />
      <NextImage
        src='/main-event/description/cloud-bottom-right.png'
        alt='Awan'
        width={775}
        height={360}
        className='absolute bottom-4 right-0 z-10 max-md:hidden'
        data-aos='fade-up-left'
        data-aos-duration='500'
        data-aos-anchor='#description'
      />
      <NextImage
        src='/main-event/description/cloud-top-right.png'
        alt='Awan'
        width={775}
        height={360}
        className='absolute right-0 top-4 z-10 opacity-80 max-md:hidden'
        data-aos='fade-down-left'
        data-aos-duration='500'
        data-aos-anchor='#description'
      />
      <NextImage
        src='/main-event/description/awan-mobile.png'
        alt='Awan'
        width={775}
        height={873}
        className='absolute z-10 h-full w-full md:hidden'
        imgClassName='h-full w-full'
      />

      <NextImage
        src='/main-event/description/top-left-flower.png'
        alt='Flower'
        width={677}
        height={571}
        className='absolute left-0 top-0'
      />
      <NextImage
        src='/main-event/description/bottom-right-flower.png'
        alt='Flower'
        width={820}
        height={729}
        className='absolute bottom-0 right-0'
      />
    </section>
  );
}
