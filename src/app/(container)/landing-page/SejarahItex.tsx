import 'swiper/css';

import * as React from 'react';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';
import { SejarahGIGS } from '@/lib/contents/landing/sejarah';

export default function SejarahItex() {
  return (
    <section className='relative flex min-h-[314px] w-full flex-col items-center justify-center md:min-h-[500px] lg:min-h-[939px]'>
      <div>
        <NextImage
          src='/landing/sejarah/star.png'
          width={298}
          height={314}
          alt='star'
          className='absolute left-0 top-0 w-[20%]'
          data-aos='fade-right'
        />
        <NextImage
          src='/landing/sejarah/pita.png'
          width={48}
          height={55}
          alt='ribbon'
          className='absolute left-[18%] top-[13%] max-lg:w-[5%]'
          data-aos='fade-right'
        />
        <NextImage
          src='/landing/sejarah/cloud-kiri.png'
          width={909}
          height={495}
          alt='cloud'
          className='absolute left-0 top-[12%] max-md:w-[70%]'
          data-aos='fade-right'
        />
        <NextImage
          src='/landing/sejarah/cloud-kanan.png'
          width={336}
          height={366}
          alt='cloud'
          className='absolute bottom-0 right-[-10%] max-lg:w-[30%] lg:right-0'
          data-aos='fade-left'
        />
        <NextImage
          src='/landing/sejarah/bunga.png'
          width={430}
          height={821}
          alt='bunga'
          className='absolute right-0 top-0 flex w-[28%] justify-end'
          data-aos='fade-left'
        />
        <NextImage
          src='/landing/sejarah/box-besar.png'
          width={1390}
          height={695}
          alt='box'
          className='absolute left-0 right-0 top-[13%] mx-auto flex w-[95%] justify-center'
          data-aos='fade-up'
        />
        <NextImage
          src='/landing/sejarah/box-kecil.png'
          width={593}
          height={238}
          alt='box'
          className='absolute bottom-[20%] left-[5%] z-20 w-[60%] md:bottom-[2%] lg:bottom-[20%] xl:bottom-[6%] 2xl:left-[15%] 2xl:w-[80%]'
          data-aos='fade-up'
        />
        <div
          className='absolute left-[24%] top-[36%] flex w-1/2 items-center justify-center lg:left-[22%] lg:top-[33%] xl:left-[25%] xl:top-[40%] 2xl:left-[25%] 2xl:top-[45%]'
          data-aos='fade-up'
        >
          <Swiper
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            loop={true}
            modules={[Autoplay]}
            className='flex items-center justify-center'
          >
            {SejarahGIGS.map((s, index) => (
              <SwiperSlide
                key={index}
                className='flex items-center justify-center'
              >
                <NextImage
                  width={s.width}
                  height={s.height}
                  src={s.src}
                  alt={`image-${index}`}
                  className='mx-auto flex w-[65%] items-center justify-center lg:w-3/4'
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className='absolute bottom-[27%] left-[32%] z-30 w-1/2 -rotate-3 lg:bottom-[27%] lg:left-[30%] xl:bottom-[15%] xl:left-[25%] 2xl:left-[29%]'>
          <Swiper
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            loop={true}
            modules={[Autoplay]}
            className='flex items-center justify-center'
          >
            {SejarahGIGS.map((s, index) => (
              <SwiperSlide
                key={index}
                className='flex items-center justify-center'
              >
                <Typography
                  font='Helvetica-Bubble'
                  variant='h1'
                  className='text-typo-colorful-pink'
                  data-aos='fade-up'
                >
                  {s.year}
                </Typography>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
