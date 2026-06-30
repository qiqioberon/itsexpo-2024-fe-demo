'use client';

import Aos from 'aos';
import { ArrowDown } from 'lucide-react';
import * as React from 'react';

import IconButton from '@/components/buttons/IconButton';
import NextImage from '@/components/NextImage';

export default function Hero() {
  React.useEffect(() => {
    Aos.init();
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
    <section
      id='hero'
      className='relative flex min-h-[800px] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-pink-300 to-light-blue-400 py-40 md:min-h-[1024px]'
    >
      <NextImage
        src='/main-event/hero/TopCloudMobile.png'
        width={300}
        height={290}
        alt='Cloud'
        className='absolute right-0 top-0 z-10 w-[80%] md:hidden'
        imgClassName='w-full h-full'
        data-aos='fade-down-left'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />
      <NextImage
        src='/main-event/hero/TopCloud.png'
        width={561}
        height={449}
        alt='Cloud'
        className='absolute -top-10 right-0 z-10 hidden w-[50%] sm:block'
        imgClassName='w-full h-full'
        data-aos='fade-down-left'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/bottomCloud.png'
        width={987}
        height={458}
        alt='Cloud'
        className='relative bottom-0 z-10 hidden w-3/4 translate-y-full sm:block lg:left-10'
        imgClassName='w-full h-full'
        data-aos='fade-up-right'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />
      <NextImage
        src='/main-event/hero/BottomCloudMobile.png'
        width={366}
        height={228}
        alt='Cloud'
        className='absolute bottom-0 left-0 z-10 w-3/4 translate-y-full sm:hidden'
        imgClassName='w-full h-full'
        data-aos='fade-up-right'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/YellowStar.png'
        width={527}
        height={614}
        alt='Star'
        className='absolute left-0 top-36 z-20 w-1/2 sm:top-10 md:w-2/5'
        imgClassName='w-full h-full'
        data-aos='fade-right'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />
      <NextImage
        src='/main-event/hero/PurpleStar.png'
        width={437}
        height={455}
        alt='Star'
        className='absolute right-0 top-1/3 z-20 w-1/2 md:right-[5%] md:w-1/3 lg:top-[25%]'
        imgClassName='w-full h-full'
        data-aos='fade-left'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />
      <NextImage
        src='/main-event/hero/BigWhiteFlower.png'
        width={426}
        height={399}
        alt='Flower'
        className='absolute -left-16 top-20 z-20 w-[90%] sm:-left-14 sm:top-24 sm:w-[50%]'
        imgClassName='w-full h-full'
        data-aos='zoom-in'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />
      <NextImage
        src='/main-event/hero/m_Rope.png'
        width={86}
        height={69}
        alt='Rope'
        className='absolute right-20 top-20 z-20 w-[19%] sm:left-44 sm:top-44 sm:w-[13%] md:left-44 md:top-48 md:w-[15%] lg:left-64 lg:w-[14%] min-[1400px]:left-[400px] min-[1400px]:top-48 min-[1400px]:w-[10%]'
        imgClassName='w-full h-full'
        data-aos='fade-down'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/PurpleEmeraldLeft.png'
        width={58}
        height={53}
        alt='Emerald'
        className='absolute left-16 top-36 z-20 w-[4%] min-[550px]:left-24 min-[550px]:top-32 sm:left-10 sm:top-52 md:top-64 lg:left-24 lg:top-64'
        imgClassName='w-full h-full'
        data-aos='zoom-in'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/GreyStarLeft.png'
        width={79}
        height={89}
        alt='Star'
        className='absolute left-20 top-40 z-20 w-[8%] min-[550px]:left-28 sm:left-12 sm:top-[250px] sm:w-[7%] md:top-[320px] md:w-[5%] lg:left-16 lg:top-[320px] min-[1400px]:left-20 min-[1400px]:top-[380px]'
        imgClassName='w-full h-full'
        data-aos='zoom-in'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/glitterFlowerMobile.png'
        width={172}
        height={311}
        alt='Flower'
        className='absolute right-0 top-32 z-20 w-[50%] sm:hidden'
        imgClassName='w-full h-full'
        data-aos='fade-left'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/glitterFlower.png'
        width={486}
        height={662}
        alt='Flower'
        className='absolute z-20 hidden sm:-right-16 sm:top-5 sm:block sm:w-[55%] md:right-0 md:top-20 md:w-[50%] lg:-right-6 lg:top-2 lg:w-[45%]'
        imgClassName='w-full h-full'
        data-aos='fade-left'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/emeraldRight.png'
        width={30}
        height={30}
        alt='Emerald'
        className='absolute right-10 top-[330px] z-20 w-[6%] min-[550px]:top-[380px] sm:right-4 sm:top-[310px] md:right-20 md:top-[400px] min-[1400px]:right-36 min-[1400px]:top-[550px] min-[1400px]:w-[5%]'
        imgClassName='w-full h-full'
        data-aos='fade-left'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/bottomRope.png'
        width={105}
        height={53}
        alt='Rope'
        className='absolute right-[30%] top-[45%] z-20 w-1/4 md:right-[20%] md:top-1/2 md:w-1/5'
        imgClassName='w-full h-full'
        data-aos='fade-up-left'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/bottomRopeMobile.png'
        width={106}
        height={53}
        alt='Rope'
        className='absolute right-0 top-[420px] z-20 w-[25%] min-[550px]:top-[470px] sm:hidden'
        imgClassName='w-full h-full'
        data-aos='fade-up'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/bigTitle.png'
        width={707}
        height={395}
        alt='Title'
        className='absolute left-1/2 top-48 z-20 hidden w-[60%] translate-x-[-50%] sm:block md:top-56 md:w-[55%] lg:w-[53%]'
        imgClassName='w-full h-full'
        data-aos='zoom-in'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/Date.png'
        width={277}
        height={132}
        alt='Date'
        className='absolute right-5 top-[370px] z-20 w-[40%] min-[550px]:top-[420px] sm:right-16 sm:top-[320px] sm:w-[25%] md:right-36 md:top-[400px] md:w-[23%] lg:right-36 lg:w-[23%] min-[1400px]:right-64 min-[1400px]:top-[500px] min-[1400px]:w-[20%]'
        imgClassName='w-full h-full'
        data-aos='fade-up-left'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/bigTitleMobile.png'
        width={234}
        height={167}
        alt='Title'
        className='absolute top-56 z-20 w-[55%] sm:hidden'
        imgClassName='w-full h-full'
        data-aos='zoom-in'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/blueStarRight.png'
        width={31}
        height={31}
        alt='Star'
        className='absolute right-20 top-[330px] z-20 w-[9%] min-[550px]:right-24 min-[550px]:top-[370px] sm:right-12 sm:top-[260px] sm:w-[6%] md:right-28 md:top-[340px] min-[1400px]:right-44 min-[1400px]:top-[450px] min-[1400px]:w-[4%]'
        imgClassName='w-full h-full'
        data-aos='fade-left'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/BlueFlowerLeft.png'
        width={74}
        height={78}
        alt='Flower'
        className='absolute left-10 top-52 z-20 w-[8%] sm:left-14 sm:top-[300px] sm:w-[7%] md:left-24 md:top-[380px] md:w-[5%] lg:left-32 min-[1400px]:left-44 min-[1400px]:top-[440px]'
        imgClassName='w-full h-full'
        data-aos='fade-right'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/Title.png'
        width={330}
        height={172}
        alt='Title'
        className='absolute top-28 z-20 w-[45%] min-[550px]:top-20 sm:left-20 sm:top-52 sm:w-[23%] lg:left-36 lg:w-[25%] min-[1400px]:left-56 min-[1400px]:top-60 min-[1400px]:w-[22%]'
        imgClassName='w-full h-full'
        data-aos='fade-down'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/redFlowerLeft.png'
        width={151}
        height={148}
        alt='Flower'
        className='absolute left-10 top-60 z-20 w-[20%] min-[550px]:left-14 sm:left-20 sm:top-[320px] sm:w-[12%] md:left-32 md:top-[390px] md:w-[10%] lg:left-44 lg:top-[400px] min-[1400px]:left-64 min-[1400px]:top-[480px]'
        imgClassName='w-full h-full'
        data-aos='fade-right'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/ChronicleClip.png'
        width={477}
        height={242}
        alt='Clip'
        className='absolute left-0 top-[350px] z-20 w-[45%] min-[550px]:top-[400px] sm:top-[380px] md:left-24 md:top-[470px] md:w-[30%] lg:left-32 lg:top-[530px] lg:w-[32%] min-[1400px]:top-[620px]'
        imgClassName='w-full h-full'
        data-aos='fade-up-right'
        data-aos-duration='1000'
        data-aos-anchor-placement='top-bottom'
      />

      <NextImage
        src='/main-event/hero/Texture.png'
        width={1440}
        height={1024}
        alt='texture'
        className='absolute left-0 top-0 z-0 h-full w-full'
        imgClassName='w-full h-full'
        priority
      />
      <IconButton
        variant='blue'
        size='large'
        Icon={ArrowDown}
        onClick={handleScroll}
        className='absolute top-[500px] z-40 animate-bounce md:top-[600px] lg:top-[700px] min-[1440px]:top-[800px]'
        data-aos='zoom-in'
        data-aos-duration='1000'
      />
    </section>
  );
}
