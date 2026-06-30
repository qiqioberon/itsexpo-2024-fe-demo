'use client';
import Aos from 'aos';
import * as React from 'react';

import NextImage from '@/components/NextImage';

export default function ComingSoonPage() {
  React.useEffect(() => {
    Aos.init();
  });
  return (
    <main
      style={{
        background: 'linear-gradient(to left, #F0F4CE, #C5E2E8)',
        height: '100vh',
        width: 'auto',
        overflow: 'hidden',
        position: 'relative',
      }}
      className='m-0 flex items-center justify-center p-0'
      id='coming-soon'
    >
      <NextImage
        src='/coming-soon/web/texture.png'
        alt='Texture'
        width={1440}
        height={1024}
        className='absolute z-10 h-full w-full'
        imgClassName='w-full h-full'
        priority
      />
      <NextImage
        src='/coming-soon/web/purplegradient.png'
        alt='Gradient'
        width={2753}
        height={2473}
        className='absolute h-full w-full'
        imgClassName='w-full h-full'
        priority
      />
      <NextImage
        src='/coming-soon/web/comingsoon.png'
        alt='Coming Soon'
        width={723}
        height={363}
        className='z-20 flex h-auto w-64 items-center justify-center md:h-auto md:w-[500px] lg:h-auto lg:w-[722px]'
        data-aos='fade'
        data-aos-duration='240'
        data-aos-anchor='#not-found'
        priority
      />
      <NextImage
        src='/coming-soon/web/butterfly.png'
        alt='Butterfly'
        width={354}
        height={480}
        className='absolute left-[1%] top-[32%] z-20 h-auto w-32 md:left-[5%] md:top-[20%] md:h-auto md:w-[200px] lg:left-[12%] lg:top-[11%] lg:h-auto lg:w-[354px]'
        data-aos='fade-right'
        data-aos-duration='240'
        data-aos-anchor='#not-found'
      />
      <NextImage
        src='/coming-soon/web/threepetals.png'
        alt='Petals'
        width={195}
        height={162}
        className='absolute left-[35%] top-[36%] h-auto w-24 md:left-[35%] md:top-[20%] md:size-full'
        data-aos='fade-down'
        data-aos-duration='240'
        data-aos-anchor='#not-found'
      />
      <NextImage
        src='/coming-soon/web/greengraffiti.png'
        alt='Green Graffiti'
        width={1004}
        height={953}
        className='absolute top-0 h-auto w-[612] md:left-0 md:size-full'
      />

      <NextImage
        src='/coming-soon/web/bigstar_left.png'
        alt='Star'
        width={266}
        height={251}
        className='absolute bottom-36 left-10 z-10 md:bottom-0 md:left-40'
        imgClassName='size-1/2 md:size-full'
        data-aos='fade-up-right'
        data-aos-duration='240'
        data-aos-anchor='#not-found'
      />
      <NextImage
        src='/coming-soon/web/plant.png'
        alt='Plant'
        width={351}
        height={514}
        className='absolute bottom-0 left-0 h-auto w-60 md:h-auto md:w-full'
        data-aos='fade-up-right'
        data-aos-duration='240'
        data-aos-anchor='#not-found'
      />

      <NextImage
        src='/coming-soon/web/littlestar_left.png'
        alt='Star'
        width={97}
        height={82}
        className='absolute bottom-1/4 left-16 z-10 flex -translate-x-1/2 -translate-y-1/2 transform md:bottom-72 md:left-24'
        imgClassName='size-2/3 md:size-full'
        data-aos='fade-up-right'
        data-aos-duration='240'
        data-aos-anchor='#not-found'
      />
      <NextImage
        src='/coming-soon/web/purplegraffiti.png'
        alt='Purple Graffiti'
        width={740}
        height={1013}
        className='absolute bottom-0 right-0 h-auto w-[558] rotate-90 md:h-auto md:w-[900] md:rotate-0'
      />
      <NextImage
        src='/coming-soon/web/bigstar_right.png'
        alt='Star'
        width={465}
        height={390}
        className='absolute right-0 top-0 h-auto w-32 md:h-auto md:w-[200px] lg:h-auto lg:w-[396px]'
        data-aos='fade-down-left'
        data-aos-duration='240'
        data-aos-anchor='#not-found'
      />
      <NextImage
        src='/coming-soon/web/littlestar_right.png'
        alt='Star'
        width={111}
        height={93}
        className='absolute right-[54%] top-0 h-auto w-[90px] md:right-[30%] md:h-auto md:w-[110]'
        data-aos='fade-down'
        data-aos-duration='240'
        data-aos-anchor='#not-found'
      />
      <NextImage
        src='/coming-soon/web/twoleaves.png'
        alt='Leaves'
        width={247}
        height={248}
        className='absolute bottom-0 right-[10%] z-10 flex h-auto w-[170px] md:h-auto md:w-[240px]'
        data-aos='fade-up-left'
        data-aos-duration='240'
        data-aos-anchor='#not-found'
      />
      <NextImage
        src='/coming-soon/web/tulips.png'
        alt='Tulips'
        width={290}
        height={477}
        className='absolute bottom-0 right-0 h-auto w-32 md:bottom-0 md:h-auto md:w-48'
        data-aos='fade-up-left'
        data-aos-duration='240'
        data-aos-anchor='#not-found'
      />
    </main>
  );
}
