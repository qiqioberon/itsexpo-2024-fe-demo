import { ArrowDown } from 'lucide-react';
import * as React from 'react';

import IconButton from '@/components/buttons/IconButton';
import NextImage from '@/components/NextImage';

export default function Hero() {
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
    <section className='relative flex min-h-[800px] w-full flex-col items-center justify-center lg:min-h-[1024px]'>
      <div
        className='relative z-10 flex flex-col items-center justify-center'
        data-aos='zoom-in'
      >
        <NextImage
          src='/landing/hero/itex2024.png'
          width={876}
          height={593}
          alt='itex2024'
          className='w-full md:w-3/4 lg:w-[90%]'
        />
        <IconButton
          variant='blue'
          Icon={ArrowDown}
          onClick={handleScroll}
          className='mt-24 animate-bounce md:mt-8'
        />
        <NextImage
          src='/landing/hero/butterfly-right.png'
          width={336}
          height={334}
          alt='butterfly'
          className='absolute -right-2 -top-16 w-[25%] md:-top-24 md:right-0 md:w-1/4 lg:-right-36 lg:-top-36 lg:w-[35%]'
        />
        <NextImage
          src='/landing/hero/butterfly-left.png'
          width={319}
          height={300}
          alt='butterfly'
          className='absolute bottom-0 left-0 w-[30%] md:w-1/5 lg:-bottom-16 lg:-left-32 lg:w-[35%]'
        />
      </div>
      <NextImage
        src='/landing/hero/cloud.png'
        width={275}
        height={358}
        alt='cloud'
        className='absolute bottom-0 left-0 w-[20%]'
      />
    </section>
  );
}
