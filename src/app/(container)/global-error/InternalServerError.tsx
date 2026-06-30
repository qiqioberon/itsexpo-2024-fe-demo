'use client';

import { SiInstagram } from '@icons-pack/react-simple-icons';
import Aos from 'aos';
import { Home } from 'lucide-react';
import React from 'react';

import ButtonLink from '@/components/links/ButtonLink';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function InternalError() {
  React.useEffect(() => {
    Aos.init();
  }, []);

  return (
    <section className='relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-r from-blue-300 via-[#AA99CA] via-70% to-blue-100'>
      <NextImage
        src='/internal-server-error/texture.png'
        width={2880}
        height={2048}
        alt='texture'
        className='absolute h-full w-full'
        imgClassName='w-full h-full'
        priority
      />
      <NextImage
        src='/internal-server-error/pink-flower.png'
        width={980}
        height={1004}
        alt='pink flower'
        className='absolute bottom-0 right-0 z-10 w-[50%] max-[350px]:w-[40%] md:w-[40%] lg:w-[35%] xl:w-[30%]'
        data-aos='fade-left'
        data-aos-duration='500'
        data-aos-delay='300'
      />
      <NextImage
        src='/internal-server-error/purple-flower.png'
        width={980}
        height={1004}
        alt='purple flower'
        className='absolute bottom-0 left-0 z-10 w-[50%] max-[350px]:w-[40%] md:w-[45%] lg:w-[38%] xl:w-[33%]'
        data-aos='fade-right'
        data-aos-duration='500'
        data-aos-delay='300'
      />
      <NextImage
        src='/internal-server-error/back-pink-flower.png'
        width={1028}
        height={1162}
        alt='back pink flower'
        className='absolute bottom-0 right-0 w-[50%] max-[350px]:w-[45%] md:w-[45%] lg:w-[40%] xl:w-[35%] 2xl:w-[33%]'
        data-aos='fade-left'
        data-aos-duration='500'
        data-aos-delay='100'
      />
      <NextImage
        src='/internal-server-error/back-purple-flower.png'
        width={1028}
        height={1162}
        alt='back purple flower'
        className='absolute bottom-0 left-0 w-[50%] max-[350px]:w-[40%] md:w-[40%] lg:w-[33%] xl:w-[30%] 2xl:w-[28%]'
        data-aos='fade-right'
        data-aos-duration='500'
        data-aos-delay='100'
      />
      <NextImage
        src='/internal-server-error/left-cloud.png'
        width={1231}
        height={892}
        alt='left cloud'
        className='absolute left-0 top-0 w-[50%] lg:w-[35%] 2xl:w-[30%]'
        data-aos='fade-right'
        data-aos-duration='500'
        data-aos-delay='500'
      />
      <NextImage
        src='/internal-server-error/right-cloud.png'
        width={1231}
        height={892}
        alt='right cloud'
        className='absolute right-0 top-0 w-[50%] lg:w-[30%] 2xl:w-[28%]'
        data-aos='fade-left'
        data-aos-duration='500'
        data-aos-delay='500'
      />
      <NextImage
        src='/internal-server-error/top-flower.png'
        width={737}
        height={779}
        alt='top flower'
        className='absolute top-16 mx-auto w-[55%] max-[350px]:top-14 max-[350px]:w-[45%] md:w-[45%] lg:-top-5 lg:w-[23%] 2xl:-top-10 2xl:w-[20%]'
        data-aos='fade-up-left'
        data-aos-duration='500'
        data-aos-delay='400'
      />
      <NextImage
        src='/internal-server-error/bottom-flower.png'
        width={644}
        height={645}
        alt='bottom flower'
        className='absolute bottom-14 mx-auto w-[45%] max-[350px]:bottom-5 max-[350px]:w-[40%] md:w-[40%] lg:-bottom-5 lg:w-[20%] 2xl:-bottom-10 2xl:w-[17%]'
        data-aos='fade-up-right'
        data-aos-duration='500'
        data-aos-delay='500'
      />

      <div className='space-y-5 md:mb-16 lg:mb-20'>
        <div className='mx-auto w-[80%] pr-10 md:w-[60%] md:pr-14 lg:w-[45%]'>
          <NextImage
            src='/internal-server-error/500.png'
            width={995}
            height={934}
            alt='500'
            className='w-full'
            priority
            data-aos='fade-up'
            data-aos-duration='500'
            data-aos-delay='100'
          />
        </div>
        <Typography
          as='h1'
          variant='h1'
          weight='bold'
          className='text-center text-2xl text-typo-colorful-lime-green'
          data-aos='fade-up'
          data-aos-duration='500'
          data-aos-delay='300'
        >
          Internal Server Error
        </Typography>

        <div className='z-20 mx-auto flex w-fit flex-col items-center justify-center space-x-0 space-y-3 pt-3 md:flex-row md:space-x-6 md:space-y-0'>
          <ButtonLink
            href='/'
            size='medium'
            variant='info'
            appearance='light'
            className='w-full font-bold transition duration-200 hover:bg-gray-100 hover:text-info-dark md:w-fit'
            leftIcon={Home}
            leftIconClassName='text-info-dark md:text-2xl text-2xl'
            data-aos='fade-right'
            data-aos-duration='500'
            data-aos-delay='500'
            data-aos-anchor='#ukex-text'
          >
            Homepage
          </ButtonLink>
          <ButtonLink
            href='https://www.instagram.com/its_expo/'
            size='medium'
            variant='info'
            appearance='light'
            className='font-bold transition duration-200 hover:bg-gray-100 hover:text-info-dark'
            leftIcon={SiInstagram}
            leftIconClassName='text-info-dark md:text-2xl text-2xl'
            data-aos='fade-left'
            data-aos-duration='500'
            data-aos-delay='500'
            data-aos-anchor='#ukex-text'
          >
            Instagram ITS EXPO 2024
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
