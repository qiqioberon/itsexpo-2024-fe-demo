'use client';

import 'swiper/css';

import * as React from 'react';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import NextImage from '@/components/NextImage';

export default function Gallery() {
  const Images = [
    {
      src: '/gala-premier/redcarpet.jpeg',
      alt: 'Red Carpet',
      width: 736,
      height: 552,
    },
    {
      src: '/gala-premier/redcarpet2.jpeg',
      alt: 'Red Carpet',
      width: 650,
      height: 488,
    },
    {
      src: '/gala-premier/redcarpet3.jpeg',
      alt: 'Red Carpet',
      width: 736,
      height: 981,
    },
  ];
  return (
    <div className='relative flex h-full items-center justify-center overflow-hidden bg-pink-200 py-20'>
      <div className='flex flex-col items-center justify-center'>
        <NextImage
          src='/gala-premier/gallery.png'
          alt='gallery'
          width={478}
          height={193}
          className='relative z-50 translate-y-10 max-md:w-[80%]'
        />

        <Swiper
          spaceBetween={270}
          slidesPerView={2}
          breakpoints={{
            500: {
              slidesPerView: 3,
              spaceBetween: 300,
            },
            1024: {
              slidesPerView: 2,
              spaceBetween: 400,
            },
            1440: {
              slidesPerView: 2,
              spaceBetween: 500,
            },
          }}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          loop={true}
          modules={[Autoplay]}
          centeredSlides
          className='relative z-40 flex w-screen items-center justify-center px-20'
        >
          {Images.map((image) => (
            <SwiperSlide key={image.src}>
              <NextImage
                src={image.src}
                alt={image.alt}
                width={1067}
                height={588}
                className='h-[200px] w-[300px] overflow-hidden rounded-lg object-cover lg:h-[400px] lg:w-[700px] xl:h-[588px] xl:w-[900px]'
              />
            </SwiperSlide>
          ))}
          {Images.map((image) => (
            <SwiperSlide key={image.src}>
              <NextImage
                src={image.src}
                alt={image.alt}
                width={1067}
                height={588}
                className='h-[200px] w-[300px] overflow-hidden rounded-lg object-cover lg:h-[400px] lg:w-[700px] xl:h-[588px] xl:w-[900px]'
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <NextImage
        src='/gala-premier/mark1.png'
        alt='spiral'
        width={771}
        height={1282}
        className='absolute left-0 top-0 w-[15%]'
      />
      <NextImage
        src='/gala-premier/mark2.png'
        alt='spiral'
        width={620}
        height={1019}
        className='absolute right-0 top-0 w-[20%]'
      />
      <NextImage
        src='/gala-premier/flower5.png'
        alt='flower'
        width={720}
        height={760}
        className='absolute bottom-5 right-0 w-[30%]'
      />
      <NextImage
        src='/gala-premier/flower6.png'
        alt='flower'
        width={1157}
        height={868}
        className='absolute bottom-5 left-5 w-[30%]'
      />
    </div>
  );
}
