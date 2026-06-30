'use client';
import AOS from 'aos';
import { ArrowDown } from 'lucide-react';
import * as React from 'react';

import IconButton from '@/components/buttons/IconButton';
import NextImage from '@/components/NextImage';

export default function HeroConvex() {
  React.useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  const handleScroll = () => {
    const element = document.getElementById('description');
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className='relative flex h-full min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#F7CEE2] to-[#D8ECF0] py-40'>
      <div className='absolute top-0 h-full w-full' id='hero'>
        <NextImage
          src='/convex/hero/convex.png'
          width={1440}
          height={1024}
          alt='CONVEX'
          className='absolute left-1/2 top-1/2 z-40 w-[80%] -translate-x-1/2 -translate-y-1/2 lg:w-[60%]'
          data-aos='zoom-in'
          data-aos-duration='1200'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/convex/hero/righttop.png'
          width={1440}
          height={1024}
          alt='righttop'
          className='absolute right-0 top-0 z-10 w-1/2 max-md:hidden'
          data-aos='fade-down-left'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/convex/hero/rightbottom.png'
          width={1440}
          height={1024}
          alt='rightbottom'
          className='absolute bottom-[50px] right-0 z-10 w-1/5 max-md:hidden'
          data-aos='fade-up-left'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/convex/hero/leftbottom.png'
          width={1440}
          height={1024}
          alt='leftbottom'
          className='absolute bottom-[50px] left-0 z-10 w-3/4 max-md:hidden'
          data-aos='fade-up-right'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/convex/hero/topleftmobile.png'
          width={1440}
          height={844}
          alt='topleftmobile'
          className='absolute right-0 top-0 z-10 w-[90%] md:hidden'
          data-aos='fade-down-left'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/convex/hero/rightbottommobile.png'
          width={390}
          height={844}
          alt='rightbottommobile'
          className='absolute bottom-[25px] right-0 z-10 w-[61%] md:hidden'
          data-aos='fade-up-left'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/convex/hero/leftcentermobile.png'
          width={989}
          height={458}
          alt='leftcentermobile'
          className='absolute bottom-[100px] z-10 w-full md:hidden'
          data-aos='fade-up-right'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/convex/hero/texture.png'
          width={1440}
          height={1024}
          alt='texture'
          className='absolute top-0 z-20 h-full w-full max-md:hidden'
          imgClassName='w-full h-full'
          priority
        />
        <NextImage
          src='/convex/hero/texturemobile.png'
          width={390}
          height={844}
          alt='texturemobile'
          className='absolute top-0 z-20 h-full w-full md:hidden'
          imgClassName='w-full h-full'
          priority
        />
        <NextImage
          src='/convex/hero/flowers.png'
          width={1440}
          height={1024}
          alt='flowers'
          className='absolute right-[15%] top-1/2 z-30 -mt-[19%] w-[39%] -translate-y-1/2'
          data-aos='fade-down-left'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/convex/hero/leaves.png'
          width={1440}
          height={1024}
          alt='leaves'
          className='absolute left-0 top-1/2 z-30 mt-[10%] w-[30%] -translate-y-1/2'
          data-aos='fade-up-right'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/convex/hero/leftspiral.png'
          width={1440}
          height={1024}
          alt='leftspiral'
          className='absolute left-[7%] top-1/2 z-30 -mt-[10%] w-[32%] -translate-y-1/2'
          data-aos='fade-down-right'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
        <NextImage
          src='/convex/hero/rightspiral.png'
          width={1440}
          height={1024}
          alt='rightspiral'
          className='absolute right-[6%] top-1/2 z-30 mt-[2%] w-[55%] -translate-y-1/2'
          data-aos='fade-up-left'
          data-aos-duration='1000'
          data-aos-anchor='#hero'
        />
      </div>
      <IconButton
        variant='blue'
        size='large'
        Icon={ArrowDown}
        onClick={handleScroll}
        className='absolute bottom-[30%] z-40 max-sm:bottom-[30%]'
        data-aos='zoom-in'
        data-aos-duration='1000'
      />
    </section>
  );
}
