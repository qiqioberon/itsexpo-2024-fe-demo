'use client';

import Aos from 'aos';
import * as React from 'react';

import LinkCreated from '@/app/(shortener)/link-shortener/containers/LinkCreated';
import LinkShortenerForm from '@/app/(shortener)/link-shortener/containers/LinkShortenerForm';
import NextImage from '@/components/NextImage';

export default function LinkShortenerPage() {
  const [slug, setSlug] = React.useState('');

  React.useEffect(() => {
    Aos.init();
  });

  return (
    <main
      style={{
        background: 'linear-gradient(to bottom right,#E981B5, #F9F7ED,#E4DEED)',
        height: '100vh',
        width: 'auto',
        overflow: 'hidden',
        position: 'relative',
      }}
      className='m-0 flex items-center justify-center p-0'
      id='link-shortener'
    >
      <NextImage
        src='/link-shortener/texture.png'
        alt='Texture'
        width={1920}
        height={1080}
        className='absolute z-10 h-full w-full'
        imgClassName='w-full h-full'
        priority
      />
      <NextImage
        src='/link-shortener/YellowGradient.png'
        alt='Yellow Gradient'
        width={1269}
        height={565}
        className='absolute right-0 top-0 w-[90%] md:w-[60%]'
        priority
      />
      <NextImage
        src='/link-shortener/GreenGraffiti.png'
        alt='Green Graffiti'
        width={600}
        height={900}
        className='absolute left-0 top-0 h-[460px] w-[348px] md:h-[900px] md:w-auto'
        priority
      />
      <div
        className='absolute top-[15%] z-50 h-[200px] w-[320px] justify-evenly md:top-[5%] md:w-[500px] lg:w-[700px]'
        data-aos='fade-down'
        data-aos-duration='240'
        data-aos-anchor='#link-shortener'
      >
        <NextImage
          src='/link-shortener/petal.png'
          alt='Left Petal'
          width={168}
          height={122}
          className='absolute left-0 top-0 w-[85px] scale-x-[-1] transform md:w-[168px]'
        />
        <NextImage
          src='/link-shortener/linkShortener.png'
          alt='Link Shortener'
          width={498}
          height={189}
          className='absolute left-[50%] top-[4%] w-[260px] -translate-x-1/2 transform md:top-[30%] md:w-[350px] lg:h-[189px] lg:w-[498px]'
        />
        <NextImage
          src='/link-shortener/petal.png'
          alt='Right Petal'
          width={168}
          height={122}
          className='absolute right-0 top-0 w-[85px] md:w-[168px]'
        />
      </div>

      <NextImage
        src='/link-shortener/BluePlant.png'
        alt='Blue Plant'
        width={380}
        height={420}
        className='absolute bottom-0 left-0 z-20 h-[180px] w-[140px] md:h-[495px] md:w-auto'
        data-aos='fade-up-right'
        data-aos-duration='240'
        data-aos-anchor='#link-shortener'
      />
      <NextImage
        src='/link-shortener/sunflower.png'
        alt='Sunflower'
        width={335}
        height={362}
        className='absolute bottom-0 left-[15%] z-20 h-[100px] w-[140px] md:h-[255px] md:w-[335px]'
        data-aos='fade-up-right'
        data-aos-duration='240'
        data-aos-anchor='#link-shortener'
      />

      <NextImage
        src='/link-shortener/LeftPlant.png'
        alt='Left Plant'
        width={490}
        height={644}
        className='absolute left-0 h-[350px] w-[150px] md:top-[4%] md:h-[700px] md:w-auto'
        data-aos='fade-right'
        data-aos-duration='240'
        data-aos-anchor='#link-shortener'
      />
      <NextImage
        src='/link-shortener/LeftStar.png'
        alt='Left Star'
        width={90}
        height={83}
        className='absolute bottom-[16%] left-[35%] z-10 h-[40px] w-[40px] md:left-[16%] md:h-[90px] md:w-auto'
        data-aos='fade-up'
        data-aos-duration='240'
        data-aos-anchor='#link-shortener'
      />
      <NextImage
        src='/link-shortener/PurpleGradient.png'
        alt='Purple Gradient'
        width={1920}
        height={1080}
        className='absolute bottom-0 md:h-full md:w-full'
        imgClassName='w-full h-full'
        priority
      />
      <NextImage
        src='/link-shortener/PurpleGraffiti.png'
        alt='Purple Graffiti'
        width={650}
        height={300}
        className='absolute bottom-0 right-0 h-[115px] w-[250px] md:h-[365px] md:w-auto md:scale-150'
        priority
      />
      <NextImage
        src='/link-shortener/butterfly.png'
        alt='Butterfly'
        width={260}
        height={229}
        className='absolute right-0 top-0 h-[115px] w-[128px] md:h-[229px] md:w-[260px]'
        data-aos='fade-down-left'
        data-aos-duration='240'
        data-aos-anchor='#link-shortener'
      />
      <NextImage
        src='/link-shortener/RedFlower.png'
        alt='Red Flower'
        width={548}
        height={379}
        className='absolute bottom-0 right-0 h-[138px] w-[200px] md:h-[422px] md:w-auto md:scale-125'
        data-aos='fade-up'
        data-aos-duration='240'
        data-aos-anchor='#link-shortener'
      />
      <NextImage
        src='/link-shortener/RightPlant.png'
        alt='Right Plant'
        width={348}
        height={488}
        className='absolute bottom-0 right-0 z-10 h-[300px] w-[220px] md:right-[4%] md:h-[580px] md:w-auto md:scale-150'
        data-aos='fade-up-left'
        data-aos-duration='240'
        data-aos-anchor='#link-shortener'
      />
      <NextImage
        src='/link-shortener/RightStar.png'
        alt='Right Star'
        width={90}
        height={80}
        className='absolute bottom-[24%] right-[24%] z-10 h-[50px] w-[50px] md:bottom-1/2 md:right-[6%] md:h-[80px] md:w-auto md:scale-150'
        data-aos='fade-left'
        data-aos-duration='240'
        data-aos-anchor='#link-shortener'
      />

      <div className='relative flex h-[40%] max-h-[900px] w-[85vw] max-w-[1200px] items-center justify-center md:h-[35%] lg:h-[50%]'>
        <NextImage
          src='/link-shortener/Rectangle.png'
          alt='Rectangle'
          width={1011}
          height={577}
          className='absolute h-[30vh] max-h-[577px] w-[75vw] max-w-[1011px] justify-center'
        />
        <NextImage
          src='/link-shortener/top_right_flower.png'
          alt='Flower'
          width={367}
          height={305}
          className='absolute right-0 top-0 h-[80px] w-[90px] lg:h-[200px] lg:w-[260px]'
          data-aos='fade-down-left'
          data-aos-duration='240'
          data-aos-anchor='#link-shortener'
        />
      </div>

      <div className='absolute z-20 flex h-[193px] w-[260px] flex-col items-center justify-center gap-4 p-4 font-bold sm:gap-8 md:h-[250px] md:w-[500px] lg:h-[341px] lg:w-[745px]'>
        {slug ? (
          <LinkCreated slug={slug} />
        ) : (
          <LinkShortenerForm setSlug={setSlug} />
        )}
      </div>
    </main>
  );
}
