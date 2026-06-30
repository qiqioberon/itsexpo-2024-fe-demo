'use client';

import * as React from 'react';

import Button from '@/components/buttons/Button';
import ButtonLink from '@/components/links/ButtonLink';
import NextImage from '@/components/NextImage';
import { showToast } from '@/components/Toast';
import Typography from '@/components/Typography';

export default function GIGSAbout() {
  return (
    <section
      id='about'
      className='relative flex w-full items-center justify-center bg-gradient-to-b from-[#D8ECF0] to-[#C5B7D8]'
    >
      <div className='z-10 flex flex-col items-center justify-center gap-8 px-16 pb-28 pt-40 md:px-36 md:pb-80 md:pt-56'>
        <div className='flex flex-col gap-8'>
          <Typography
            font='Helvetica-Bubble'
            variant='d1'
            className='text-center text-4xl text-blue-500'
            data-aos='fade-up'
          >
            GIGS
          </Typography>
          <Typography
            variant='h2'
            weight='medium'
            className='text-justify text-base md:text-center'
            data-aos='fade-up'
            data-aos-delay='100'
          >
            Salah satu rangkaian acara pre-event pertama ITS EXPO 2024. Acara
            ini berisi gigs yang dimeriahkan oleh penampilan band-band mahasiswa
            ITS. Band-band tersebut akan membawakan lagu yang berbeda tahun
            musik (Millenial dan Gen Z).
          </Typography>
        </div>
        <div
          className='flex w-full flex-col justify-center gap-2 md:flex-row'
          data-aos='fade-up'
          data-aos-delay='100'
        >
          <Button
            variant='info'
            onClick={() =>
              showToast(
                'Pendaftaran telah ditutup!',
                'Sampai jumpa di event berikutnya!',
                'INFO',
              )
            }
          >
            Daftar
          </Button>
          <ButtonLink
            variant='blue'
            appearance='outlined'
            href='https://its.id/m/GUIDEBOOKGIGS24'
          >
            Guidebook
          </ButtonLink>
        </div>
      </div>
      <div id='about'>
        <NextImage
          src='/gigs/about-cloud-kananatas.png'
          width={499}
          height={383}
          alt='cloud'
          className='absolute right-0 top-[10%] flex w-[30%] justify-end md:top-0'
          data-aos='fade-left'
          data-aos-duration='500'
          data-aos-anchor='#about'
        />
        <NextImage
          src='/gigs/about-cloud-kananbawah.png'
          width={531}
          height={361}
          alt='cloud'
          className='absolute bottom-0 right-0 flex w-[40%] justify-end'
          data-aos='fade-left'
          data-aos-duration='500'
          data-aos-anchor='#about'
        />
        <NextImage
          src='/gigs/about-flower-putih.png'
          width={287}
          height={249}
          alt='bunga'
          className='absolute bottom-0 right-0 flex w-[30%] justify-end'
          data-aos='fade-left'
          data-aos-duration='500'
          data-aos-anchor='#about'
        />
        <NextImage
          src='/gigs/about-cloud-kiribawah.png'
          width={608}
          height={474}
          alt='cloud'
          className='absolute bottom-0 left-0 w-[40%]'
          data-aos='fade-right'
          data-aos-duration='500'
          data-aos-anchor='#about'
        />
        <NextImage
          src='/gigs/flower-kuning.png'
          width={247}
          height={231}
          alt='bunga'
          className='absolute left-0 right-0 top-[5%] mx-auto flex w-[30%] items-center justify-center md:top-0 md:w-[15%]'
          data-aos='fade-up'
          data-aos-duration='500'
          data-aos-anchor='#about'
        />
        <NextImage
          src='/gigs/butterfly-biru.png'
          width={361}
          height={466}
          alt='kupu-kupu'
          className='absolute right-0 top-[10%] flex w-[25%] justify-center md:top-0'
          data-aos='fade-left'
          data-aos-duration='500'
          data-aos-anchor='#about'
        />
        <NextImage
          src='/gigs/butterfly-warna.png'
          width={292}
          height={258}
          alt='kupu-kupu'
          className='absolute left-0 top-[15%] w-[30%] md:top-0'
          data-aos='fade-right'
          data-aos-duration='500'
          data-aos-anchor='#about'
        />
      </div>
    </section>
  );
}
