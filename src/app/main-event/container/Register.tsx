'use client';

import * as React from 'react';

import Button from '@/components/buttons/Button';
import NextImage from '@/components/NextImage';
import { showToast } from '@/components/Toast';
import Typography from '@/components/Typography';

export default function Register() {
  return (
    <section
      id='register'
      className='relative flex min-h-[800px] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-lime-green-100 to-light-blue-500 py-24 md:min-h-[1024px]'
    >
      {/* title */}
      <div
        className='relative z-50 flex flex-col items-center justify-center'
        data-aos='fade-up'
        data-aos-duration='500'
        data-aos-anchor='#register'
      >
        <NextImage
          src='/main-event/register/rsvp-title.png'
          width={407}
          height={186}
          alt='title'
          className='relative z-20 w-1/2 md:w-3/5 lg:w-full'
        />
        <NextImage
          src='/main-event/register/circle.png'
          width={146}
          height={125}
          alt='circle'
          className='absolute left-[10%] top-0 z-10 w-1/6 md:left-0 md:w-1/4 lg:-left-1/3 lg:w-1/2'
        />
      </div>

      {/* paper */}
      <div
        className='relative z-50 flex h-fit max-w-[350px] flex-col items-center justify-center md:max-w-[600px] lg:max-w-[800px]'
        data-aos='fade-up'
        data-aos-duration='500'
        data-aos-anchor='#register'
      >
        <NextImage
          src='/main-event/register/paper-desktop.png'
          width={894}
          height={357}
          alt='desktop paper'
          className='relative z-20 w-full max-lg:hidden'
          imgClassName='w-full h-full'
        />
        <NextImage
          src='/main-event/register/paper-mobile.png'
          width={324}
          height={239}
          alt='mobile paper'
          className='relative z-20 w-full lg:hidden'
          imgClassName='w-full h-full'
        />
        <Typography
          variant='b2'
          weight='bold'
          className='relative z-30 w-[70%] -translate-x-2 -translate-y-[135%] text-center text-xs text-typo-colorful-blue sm:w-3/5 md:-translate-x-4 md:-translate-y-[150%] lg:w-3/4 lg:-translate-y-[170%]'
        >
          Jelajahi berbagai wahana exhibition yang sangat interaktif dan
          pelajari karya-karya inovatif yang mengkolaborasikan Seni, Ilmu, dan
          Budaya. Daftarkan diri Anda sekarang dan jadilah bagian dari komunitas
          yang dinamis dan penuh semangat!
        </Typography>

        {/* star */}
        <NextImage
          src='/main-event/register/star.png'
          width={325}
          height={339}
          alt='star'
          className='absolute bottom-0 left-0 z-10 w-1/3 -translate-x-1/3 -translate-y-1/2 lg:w-1/4 lg:translate-y-0'
        />

        {/* contact person desktop */}
        <div className='absolute bottom-0 right-0 z-30 w-1/2 -translate-x-1/2 -translate-y-1/4 lg:w-2/5 lg:translate-x-1/3'>
          <NextImage
            src='/main-event/register/contact-person.png'
            width={322}
            height={167}
            alt='contact person'
            className='w-full'
            imgClassName='w-full h-full'
          />
          <div className='absolute -translate-y-[120%] translate-x-4 rotate-[4deg] text-center md:-translate-y-[130%] md:translate-x-1/4'>
            <Typography
              variant='b3'
              weight='bold'
              className='relative z-30 text-[10px] text-pink-500'
            >
              Contact Person:
            </Typography>
            <Typography
              variant='b3'
              weight='bold'
              className='relative z-30 text-[10px] text-pink-500'
            >
              088228060814 (Valen)
            </Typography>
            <Typography
              variant='b3'
              weight='bold'
              className='relative z-30 text-[10px] text-pink-500'
            >
              087765766083 (Tangguh)
            </Typography>
          </div>
        </div>
      </div>

      <div className='relative z-50 flex flex-col items-center justify-center gap-2.5 lg:flex-row lg:gap-10'>
        <Button
          variant='blue'
          size='medium'
          className='p-3'
          onClick={() =>
            showToast('Coming Soon!', 'Nantikan informasi selanjutnya', 'INFO')
          }
        >
          <Typography variant='l1' weight='bold' className='text-white'>
            RSVP Grand Opening
          </Typography>
        </Button>
        <Button
          variant='blue'
          size='medium'
          className='p-3'
          onClick={() =>
            showToast('Coming Soon!', 'Nantikan informasi selanjutnya', 'INFO')
          }
        >
          <Typography variant='l1' weight='bold' className='text-white'>
            RSVP Grand Show 1
          </Typography>
        </Button>
        <Button
          variant='blue'
          size='medium'
          className='p-3'
          onClick={() =>
            showToast('Coming Soon!', 'Nantikan informasi selanjutnya', 'INFO')
          }
        >
          <Typography variant='l1' weight='bold' className='text-white'>
            RSVP Grand Show 2
          </Typography>
        </Button>
      </div>

      {/* cloud */}
      <NextImage
        src='/main-event/register/cloud-top-left.png'
        width={263}
        height={105}
        alt='top left cloud'
        className='absolute left-0 top-0 z-10 w-1/3 md:w-1/4'
        data-aos='fade-down-right'
        data-aos-duration='500'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/main-event/register/cloud-top-right.png'
        width={730}
        height={209}
        alt='top right cloud'
        className='absolute right-0 top-0 z-10 flex w-3/5 justify-end md:w-1/2'
        data-aos='fade-down-left'
        data-aos-duration='500'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/main-event/register/cloud-middle-left.png'
        width={263}
        height={105}
        alt='top left cloud'
        className='absolute left-0 top-[15%] z-10 w-1/3 md:top-[30%] md:w-1/4'
        data-aos='fade-right'
        data-aos-duration='500'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/main-event/register/cloud-middle-right.png'
        width={730}
        height={209}
        alt='top right cloud'
        className='absolute right-0 top-[15%] z-10 flex w-1/4 justify-end md:top-[25%] md:w-1/5 lg:top-[25%]'
        data-aos='fade-left'
        data-aos-duration='500'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/main-event/register/cloud-bottom-left.png'
        width={263}
        height={105}
        alt='bottom left cloud'
        className='absolute -left-16 bottom-[35%] z-10 w-2/5 md:bottom-[20%] md:w-1/3 lg:bottom-[15%] lg:left-0 lg:w-[30%]'
        imgClassName='w-full'
        data-aos='fade-up-right'
        data-aos-duration='500'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/main-event/register/cloud-bottom-right.png'
        width={730}
        height={209}
        alt='bottom right cloud'
        className='absolute -right-16 bottom-[15%] z-10 flex w-3/5 justify-end md:bottom-[10%] lg:right-0 lg:w-2/5'
        data-aos='fade-up-left'
        data-aos-duration='500'
        data-aos-anchor='#register'
      />
      {/* flower */}
      <NextImage
        src='/main-event/register/flower-left.png'
        width={286}
        height={368}
        alt='left flower'
        className='absolute bottom-0 left-0 z-20 w-1/4'
        data-aos='fade-up-right'
        data-aos-duration='400'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/main-event/register/flower-right.png'
        width={283}
        height={364}
        alt='texture'
        className='absolute bottom-0 right-0 z-20 flex w-1/4 justify-end'
        data-aos='fade-up-left'
        data-aos-duration='400'
        data-aos-anchor='#register'
      />

      {/* texture */}
      <NextImage
        src='/main-event/register/texture.png'
        width={1440}
        height={1024}
        alt='texture'
        className='absolute left-0 top-0 z-0 h-full w-full'
        imgClassName='w-full h-full'
        priority
      />
    </section>
  );
}
