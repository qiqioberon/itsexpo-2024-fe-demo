'use client';

import AOS from 'aos';
import * as React from 'react';

import NextImage from '@/components/NextImage';
import { cn } from '@/lib/utils';

export default function LoadingPage() {
  React.useEffect(() => {
    AOS.init({
      duration: 500,
      once: false,
    });
  }, []);

  return (
    <div
      className={cn(
        'relative h-screen w-screen overflow-hidden',
        'bg-gradient-to-b from-[#FCEE21] from-[-80%] via-[#EEAE95] via-[44%] to-[#E664A5] to-[120%]',
        'md:bg-gradient-to-br md:from-[#F2CC8A] md:from-[0%] md:via-[#EEAE95] md:via-[50%] md:to-[#E664A5] md:to-[100%]',
      )}
    >
      <NextImage
        src='/loading/texture.png'
        alt='Texture'
        width={1440}
        height={1024}
        className='absolute z-30 h-full w-full'
        imgClassName='w-full h-full'
        priority
      />

      {/* Top Elements */}
      <NextImage
        src='/loading/cloudtop.png'
        alt='Cloud Top'
        width={1440}
        height={1024}
        className='absolute z-10 h-full w-full max-sm:hidden'
        imgClassName='w-full'
        data-aos='fade-down'
      />
      <NextImage
        src='/loading/cloudmobile.png'
        alt='Cloud Mobile'
        width={810}
        height={650}
        className='absolute z-10 w-full sm:hidden'
        imgClassName='w-full'
        data-aos='fade-down'
      />
      <NextImage
        src='/loading/starleft.png'
        alt='Left Star'
        width={1440}
        height={290}
        className={cn(
          'absolute left-0 top-[8%] z-10 w-[18%]',
          'max-lg:top-[3.5%] max-sm:z-0 max-sm:w-1/4',
        )}
        data-aos='fade-right'
      />
      <NextImage
        src='/loading/starright.png'
        alt='Right Star'
        width={1440}
        height={290}
        className={cn(
          'absolute right-0 top-[5.5%] z-10 w-[12%]',
          'max-lg:top-[13.5%] max-sm:z-0 max-sm:w-1/4',
        )}
        data-aos='fade-left'
      />
      <NextImage
        src='/loading/cloudleft.png'
        alt='Left Cloud'
        width={1440}
        height={411}
        className={cn(
          'absolute left-0 top-[15%] z-10 w-[34%]',
          'max-lg:top-[8%] max-sm:hidden',
        )}
        data-aos='fade-right'
        data-aos-delay='300'
      />
      <NextImage
        src='/loading/cloudr1.png'
        alt='Right Cloud Top'
        width={1440}
        height={411}
        className={cn(
          'absolute right-0 top-[15%] z-10 w-1/4',
          'max-lg:top-[8%] max-lg:z-0 max-sm:hidden',
        )}
        data-aos='fade-left'
        data-aos-delay='300'
      />
      <NextImage
        src='/loading/cloudr2.png'
        alt='Right Cloud Bottom'
        width={1440}
        height={411}
        className={cn(
          'absolute right-0 top-[30%] z-10 w-[24%]',
          'max-lg:top-[16%] max-sm:hidden',
        )}
        data-aos='fade-left'
        data-aos-delay='500'
      />

      {/* Loading Text and Icon */}
      <div className='absolute z-40 w-full max-md:px-4 md:left-1/4 md:w-1/2'>
        <div
          className='flex h-screen flex-col items-center justify-center gap-4 md:ml-6'
          data-aos='zoom-in'
          data-aos-duration='1500'
        >
          <NextImage
            src='/loading/loading.png'
            alt='Loading'
            width={658}
            height={241}
            className='max-md:max-w-screen relative'
            imgClassName='w-full h-full max-md:max-w-screen'
            priority
          />
          <NextImage
            src='/loading/loadicon.png'
            alt='Loading Icon'
            width={55}
            height={55}
            className='relative animate-spin max-md:w-[25px] md:mr-8'
            imgClassName='w-full h-full'
            priority
          />
        </div>
      </div>

      {/* Bottom Elements */}
      <NextImage
        src='/loading/rbgreen.png'
        alt='Right Bottom Plant'
        width={1440}
        height={550}
        className='absolute bottom-0 right-0 max-h-[60%] w-[39%] max-md:w-1/2'
        imgClassName='max-h-[60%]'
        data-aos='fade-up-left'
      />
      <NextImage
        src='/loading/rbflower.png'
        alt='Right Bottom Flower'
        width={1440}
        height={550}
        className='absolute bottom-0 right-0 z-10 max-h-[36%] w-[19%] max-md:w-1/4'
        data-aos='fade-up-left'
        imgClassName='max-h-[36%]'
        data-aos-delay='500'
      />

      <NextImage
        src='/loading/whiteshadow.png'
        alt='White Background Shadow'
        width={1440}
        height={700}
        className='absolute bottom-0 left-0 z-0 max-h-[49%] w-[46%]'
      />
      <NextImage
        src='/loading/lbpink.png'
        alt='Left Bottom Flower'
        width={1440}
        height={500}
        className={cn(
          'absolute bottom-0 left-0 z-10 max-h-[51%] w-[41%]',
          'max-md:-left-12 max-md:w-3/4',
        )}
        data-aos='fade-up-right'
      />
      <NextImage
        src='/loading/lbgreen.png'
        alt='Left Bottom Plant'
        width={1440}
        height={490}
        className={cn(
          'absolute bottom-0 left-0 z-10 max-h-[49%] w-[46%]',
          'max-md:-left-6 max-md:w-full',
        )}
        data-aos='fade-up-right'
        data-aos-delay='500'
      />
    </div>
  );
}
