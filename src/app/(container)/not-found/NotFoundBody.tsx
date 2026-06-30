'use client';
import Aos from 'aos';
import { Home } from 'lucide-react';
import * as React from 'react';

import ButtonLink from '@/components/links/ButtonLink';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function NotFoundBody() {
  React.useEffect(() => {
    Aos.init();
  });

  return (
    <main
      className='relative h-screen w-full overflow-hidden bg-[#D7CEE4] bg-opacity-90'
      id='not-found'
    >
      <section className='absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transform'>
        <div className='relative flex flex-col items-center justify-center gap-y-8'>
          <NextImage
            src='/not-found/NotFound.png'
            alt='404'
            width={518}
            height={369}
            className='w-[125%] md:w-fit'
          />
          <Typography
            as='p'
            variant='h2'
            weight='bold'
            className='text-center text-[21px] text-[#37419A]'
          >
            page not found
          </Typography>
          <ButtonLink
            href='/'
            variant='danger'
            size='small'
            appearance='dark'
            className='gap-2 px-4 text-center md:px-[22px] md:py-2'
            leftIcon={Home}
          >
            Kembali ke Beranda
          </ButtonLink>
        </div>
      </section>
      <React.Fragment>
        <NextImage
          src='/not-found/textures.png'
          alt='texture'
          width={1440}
          height={1024}
          className='absolute h-full w-full opacity-40'
          imgClassName='w-full h-full'
          priority
        />
        <NextImage
          src='/not-found/cloudlefttop.png'
          alt='top left cloud'
          width={810}
          height={556}
          className='absolute -left-52 top-0 w-[125%] md:-left-40 md:w-1/2'
          data-aos='fade-down-right'
          data-aos-duration='300'
          data-aos-anchor='#not-found'
        />
        <NextImage
          src='/not-found/cloudleftmid.png'
          alt='mid left cloud'
          width={747}
          height={347}
          className='absolute -left-64 top-[392px] w-2/5 md:w-1/2'
          data-aos='fade-right'
          data-aos-duration='300'
          data-aos-anchor='#not-found'
        />
        <NextImage
          src='/not-found/cloudleftbottom.png'
          alt='bottom left cloud'
          width={613}
          height={387}
          className='absolute -left-60 bottom-16 w-[125%] md:-left-8 md:bottom-0 md:w-1/2'
          data-aos='fade-up-left'
          data-aos-duration='300'
          data-aos-anchor='#not-found'
        />
        <NextImage
          src='/not-found/cloudrighttop.png'
          alt='top right cloud'
          width={611}
          height={420}
          className='absolute -right-48 -top-0 w-4/5 md:-right-0 md:w-1/4 md:scale-150 md:transform'
          data-aos='fade-down-left'
          data-aos-duration='300'
          data-aos-anchor='#not-found'
        />
        <NextImage
          src='/not-found/cloudrightmid.png'
          alt='mid right cloud'
          width={770}
          height={357}
          className='absolute right-0 top-1/3 w-2/5 md:w-1/4'
          data-aos='fade-left'
          data-aos-duration='300'
          data-aos-anchor='#not-found'
        />
        <NextImage
          src='/not-found/cloudrightbottom.png'
          alt='bottom right cloud'
          width={913}
          height={369}
          className='absolute -right-80 bottom-0 w-[125%] md:-bottom-12 md:-right-32 md:w-1/2'
          data-aos='fade-up-left'
          data-aos-duration='300'
          data-aos-anchor='#not-found'
        />
      </React.Fragment>
    </main>
  );
}
