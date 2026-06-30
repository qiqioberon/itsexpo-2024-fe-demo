import { ArrowDown } from 'lucide-react';
import * as React from 'react';

import IconButton from '@/components/buttons/IconButton';
import NextImage from '@/components/NextImage';

export default function Hero() {
  const handleScroll = () => {
    const element = document.getElementById('event');
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY,
        behavior: 'smooth',
      });
    }
  };
  return (
    <section
      id='hero'
      className='relative flex min-h-screen w-full flex-col items-center justify-center lg:min-h-[1024px]'
    >
      <div
        className='z-10 flex flex-col items-center justify-center'
        data-aos='zoom-in'
        data-aos-duration='1000'
        data-aos-anchor='#hero'
      >
        <NextImage
          src='/whats-on/hero/hero.png'
          width={918}
          height={533}
          alt='hero'
          className='relative z-10 w-3/4 lg:w-[90%]'
          priority
        />
        <IconButton
          variant='blue'
          Icon={ArrowDown}
          onClick={handleScroll}
          className='mt-12 animate-bounce'
        />
      </div>
      <NextImage
        src='/whats-on/hero/cloud-top-left.png'
        width={646}
        height={411}
        alt='cloud'
        data-aos='fade-right'
        data-aos-duration='1000'
        data-aos-anchor='#hero'
        className='absolute left-0 top-0 w-3/4 md:w-1/2'
      />
      <NextImage
        src='/whats-on/hero/cloud-top-right.png'
        width={460}
        height={407}
        alt='cloud'
        data-aos='fade-left'
        data-aos-duration='1000'
        data-aos-anchor='#hero'
        className='absolute right-0 top-0 w-3/5 md:w-1/3'
        imgClassName='w-full'
      />
      <NextImage
        src='/whats-on/hero/cloud-bottom-left.png'
        width={766}
        height={678}
        alt='cloud'
        data-aos='fade-right'
        data-aos-duration='1000'
        className='absolute bottom-0 left-0 w-3/5 md:w-1/2'
      />
      <NextImage
        src='/whats-on/hero/cloud-bottom-right.png'
        width={619}
        height={665}
        alt='cloud'
        data-aos='fade-left'
        data-aos-duration='1000'
        className='absolute bottom-0 right-0 w-2/5 md:w-1/3'
        imgClassName='w-full'
      />
    </section>
  );
}
