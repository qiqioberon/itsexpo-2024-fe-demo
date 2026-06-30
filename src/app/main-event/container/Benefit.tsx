'use client';

import * as React from 'react';

import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';
import { cn } from '@/lib/utils';

export default function Benefit() {
  return (
    <section
      id='benefit'
      className='relative flex min-h-[800px] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#D8ECF0] to-[#F0F4CE] py-32 md:min-h-[1024px] md:py-60'
    >
      <NextImage
        src='/main-event/benefit/texture.png'
        alt='asset'
        width={2880}
        height={1848}
        className='absolute left-0 top-0 z-0 h-full w-full'
        imgClassName='w-full h-full'
        priority
      />
      <NextImage
        src='/main-event/benefit/flower-pink.png'
        alt='asset'
        width={458}
        height={492}
        className='absolute bottom-0 left-0 w-[30%] lg:w-[15%]'
        data-aos='fade-up-right'
        data-aos-duration='400'
        data-aos-anchor='#benefit'
      />
      <NextImage
        src='/main-event/benefit/flower-blue.png'
        alt='asset'
        width={786}
        height={862}
        className='absolute bottom-0 right-0 w-[40%] lg:w-[30%] xl:w-[25%]'
        data-aos='fade-up-left'
        data-aos-duration='400'
        data-aos-anchor='#benefit'
      />
      <NextImage
        src='/main-event/benefit/flower-blue-top.png'
        alt='asset'
        width={1182}
        height={1018}
        className='absolute right-0 top-10 w-[60%] md:w-[50%] lg:w-[35%] xl:w-[30%]'
        data-aos='fade-down-left'
        data-aos-duration='400'
        data-aos-anchor='#benefit'
      />
      <NextImage
        src='/main-event/benefit/cloud.png'
        alt='asset'
        width={1228}
        height={814}
        className='absolute bottom-10 right-0 w-[60%] lg:w-[50%] xl:w-[40%]'
        data-aos='fade-left'
        data-aos-duration='500'
        data-aos-anchor='#benefit'
      />
      <NextImage
        src='/main-event/benefit/cloud-tr.png'
        alt='asset'
        width={1118}
        height={694}
        className='absolute right-0 top-32 w-[60%] lg:right-16 lg:top-24 lg:w-[50%]'
        data-aos='fade-left'
        data-aos-duration='500'
        data-aos-anchor='#benefit'
      />
      <NextImage
        src='/main-event/benefit/cloud-tl.png'
        alt='asset'
        width={978}
        height={773}
        className='absolute left-0 top-20 w-[50%] lg:w-[40%]'
        data-aos='fade-right'
        data-aos-duration='500'
        data-aos-anchor='#benefit'
      />
      <NextImage
        src='/main-event/benefit/ask.png'
        alt='asset'
        width={146}
        height={175}
        className='absolute left-10 top-7 w-[10%] md:left-14 md:top-10 lg:left-16 lg:top-52 lg:z-10 lg:w-[8%] xl:left-40 xl:top-48 2xl:left-60 2xl:w-[6%]'
        data-aos='zoom-in'
        data-aos-duration='500'
        data-aos-anchor='#benefit'
      />
      <NextImage
        src='/main-event/benefit/ask-2.png'
        alt='asset'
        width={211}
        height={235}
        className='absolute right-10 top-10 w-[10%] lg:top-32 lg:w-[8%] xl:right-32 2xl:right-52 2xl:w-[6%]'
        data-aos='zoom-in'
        data-aos-duration='500'
        data-aos-anchor='#benefit'
      />

      {/* kotak */}
      <div
        className='relative flex w-[95%] items-center justify-center max-[350px]:w-full md:w-[90%] xl:w-[80%] 2xl:w-[70%]'
        data-aos='fade-up'
        data-aos-duration='500'
        data-aos-anchor='#benefit'
      >
        <NextImage
          src='/main-event/benefit/kotak-mobile.png'
          alt='asset'
          width={690}
          height={958}
          className='w-full lg:hidden'
        />
        <NextImage
          src='/main-event/benefit/kotak-desktop.png'
          alt='asset'
          width={2501}
          height={1149}
          className='hidden w-full lg:block'
        />

        {/* title */}
        <div className='absolute -top-10 flex items-center justify-center md:-top-24 lg:-top-36'>
          <div className='relative flex w-[75%] justify-center md:w-[95%] lg:w-[75%] xl:w-[70%]'>
            <NextImage
              src='/main-event/benefit/title.png'
              alt='asset'
              width={1422}
              height={425}
              className='w-full'
            />

            <Typography
              font='Helvetica'
              variant='d3'
              className='absolute top-5 mx-auto text-xl font-black text-tomato-green-500 max-[350px]:top-4 md:top-12 2xl:top-14'
            >
              What Will You Get?
            </Typography>
          </div>
        </div>

        {/* description kotak */}
        <div
          className={cn(
            'absolute flex w-[60%] rotate-2 flex-col items-center justify-center space-y-4',
            'md:mr-12 md:space-y-10',
            'lg:mr-0 lg:w-[90%] lg:flex-row lg:items-stretch lg:space-x-5 lg:space-y-0',
            'xl:space-x-10 2xl:w-[80%] 2xl:space-x-14',
          )}
        >
          <div className='rounded-2xl bg-green-100 px-4 py-6 md:px-8 md:py-10 lg:w-[50%] lg:px-4 lg:py-6 xl:px-8'>
            <Typography
              font='Helvetica'
              variant='h2'
              className='text-typo-colorful-blue max-[350px]:text-sm lg:text-3xl'
            >
              Pengalaman interaktif yang menyenangkan dengan wahana exhibition
              yang sangat interaktif.
            </Typography>
          </div>
          <div className='rounded-2xl bg-purple-100 px-4 py-6 md:px-8 md:py-10 lg:w-[50%] lg:px-4 lg:py-6 xl:px-8'>
            <Typography
              font='Helvetica'
              variant='h2'
              className='text-typo-colorful-blue max-[350px]:text-sm lg:text-3xl'
            >
              Membuka wawasan mengenai ITS melalui karya-karya yang dihasilkan.
            </Typography>
          </div>
        </div>
      </div>
    </section>
  );
}
