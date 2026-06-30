'use client';
import Aos from 'aos';
import { ArrowDown } from 'lucide-react';
import React from 'react';

import IconButton from '@/components/buttons/IconButton';
import NextImage from '@/components/NextImage';

export default function GIGSHero() {
  React.useEffect(() => {
    Aos.init();
  }, []);

  const handleScroll = () => {
    const element = document.getElementById('about');
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className='relative flex h-screen w-full items-center justify-center bg-gradient-to-b from-[#F7CEE2] to-[#D8ECF0]'>
      <div id='hero'>
        <NextImage
          src='/gigs/texture.png'
          width={1440}
          height={1024}
          alt='texture'
          className='absolute top-0 h-screen w-full'
          data-aos='zoom-in'
          data-aos-delay='100'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/gigs/cloud-kananatas.png'
          width={720}
          height={484}
          alt='cloud'
          className='absolute right-0 top-0 md:w-[35%]'
          data-aos='fade-left'
          data-aos-delay='100'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/gigs/cloud-kananbawah.png'
          width={297}
          height={385}
          alt='cloud'
          className='absolute bottom-0 right-0 flex w-[50%] justify-end max-md:hidden md:w-[20%]'
          data-aos='fade-left'
          data-aos-delay='100'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/gigs/cloud-mobile.png'
          width={238}
          height={205}
          alt='cloud'
          className='absolute bottom-0 right-0 w-[50%] md:hidden'
          data-aos='fade-left'
          data-aos-delay='100'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/gigs/cloud-kiribawah.png'
          width={1262}
          height={879}
          alt='cloud'
          className='absolute bottom-[25%] left-0 md:bottom-0 md:w-[50%]'
          data-aos='fade-right'
          data-aos-delay='100'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/gigs/ellipse.png'
          width={992}
          height={1024}
          alt='ellipse'
          className='absolute left-0 top-0 w-[40%]'
          data-aos='fade-right'
          data-aos-delay='100'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
      </div>
      <div
        className='z-10 flex flex-col items-center justify-center'
        data-aos='zoom-in'
      >
        <NextImage
          src='/gigs/landing.png'
          width={1334}
          height={914}
          alt='gigs'
          className='w-full md:w-[70%]'
        />
        <div>
          <IconButton
            variant='blue'
            Icon={ArrowDown}
            onClick={handleScroll}
            className='animate-bounce'
          />
        </div>
      </div>
    </section>
  );
}
