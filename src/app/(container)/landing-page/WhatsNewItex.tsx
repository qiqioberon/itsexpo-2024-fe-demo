import * as React from 'react';

import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function WhatsNewItex() {
  return (
    <section className='relative flex min-h-[1024px] w-full flex-col items-center justify-center'>
      <div>
        <NextImage
          src='/landing/whatsnew/topleft-cloud.png'
          width={1067}
          height={494}
          alt='cloud'
          className='absolute left-0 top-[20%] w-[50%] md:top-[10%] md:w-[70%] lg:top-0 lg:w-[80%]'
          data-aos='fade-right'
        />
        <NextImage
          src='/landing/whatsnew/botright-cloud.png'
          width={1067}
          height={494}
          alt='cloud'
          className='absolute bottom-[35%] right-0 flex w-[40%] justify-end md:bottom-[10%] md:w-[60%] lg:bottom-0 lg:w-[80%]'
          data-aos='fade-left'
        />

        <NextImage
          src='/landing/whatsnew/purple-flower.png'
          width={113}
          height={108}
          alt='flower'
          className='absolute right-[25%] top-[17%] w-[10%] sm:top-[12%] md:top-[8%] lg:top-0'
          data-aos='fade-left'
        />
        <NextImage
          src='/landing/whatsnew/pink-flower.png'
          width={61}
          height={60}
          alt='flower'
          className='absolute right-[18%] top-[21%] flex w-[5%] justify-end sm:top-[17%] sm:w-[8%] md:top-[15%] md:w-[10%] lg:top-[10%] lg:w-[15%]'
          data-aos='fade-left'
        />
        <NextImage
          src='/landing/whatsnew/big-pink-flower.png'
          width={500}
          height={500}
          alt='flower'
          className='absolute left-0 top-[32%] w-[30%] sm:top-[30%] md:top-[25%] lg:top-[20%]'
          data-aos='fade-right'
        />
        <NextImage
          src='/landing/whatsnew/small-title.png'
          width={368}
          height={104}
          alt='box'
          className='absolute right-[31%] top-[24%] flex w-[30%] justify-end sm:top-[21%] md:top-[18%]'
          data-aos='fade-right'
        />
        <NextImage
          src='/landing/whatsnew/small-star.png'
          width={100}
          height={100}
          alt='star'
          className='absolute right-[13%] top-[45%] flex w-[40%] justify-end'
          data-aos='fade-left'
        />
        <NextImage
          src='/landing/whatsnew/bundle-flower.png'
          width={353}
          height={353}
          alt='flower'
          className='absolute left-0 top-[22%] flex w-[30%] justify-end md:top-[15%] lg:top-[10%]'
          data-aos='fade-right'
        />
        <NextImage
          src='/landing/whatsnew/big-star.png'
          width={382}
          height={386}
          alt='star'
          className='absolute right-[20%] top-[50%] flex w-[30%] justify-end'
          data-aos='fade-up'
        />
        <NextImage
          src='/landing/whatsnew/text-background.png'
          width={934}
          height={394}
          alt='flower'
          className='absolute left-0 right-0 top-[30%] mx-auto hidden w-[95%] justify-center sm:flex'
          data-aos='fade-up'
        />
        <NextImage
          src='/landing/whatsnew/text-background-mobile.png'
          width={400}
          height={300}
          alt='box'
          className='absolute left-0 right-0 top-[30%] mx-auto flex w-[80%] justify-center sm:hidden'
          data-aos='fade-up'
        />
        <NextImage
          src='/landing/whatsnew/title.png'
          width={449}
          height={203}
          alt='box'
          className='absolute right-[2%] top-[25%] flex w-[40%] justify-end sm:top-[23%] md:top-[21%] lg:right-[6%] lg:top-[20%]'
          data-aos='fade-left'
        />
        <NextImage
          src='/landing/whatsnew/sticker-quotes.png'
          width={382}
          height={364}
          alt='sticker'
          className='absolute right-0 top-[50%] flex w-[25%] justify-end lg:right-[3%] lg:w-[30%]'
          data-aos='fade-up-left'
        />
        <NextImage
          src='/landing/whatsnew/botleft-flower.png'
          width={285}
          height={331}
          alt='flower'
          className='absolute left-0 top-[39%] flex w-[19%] justify-end sm:left-[-5%] md:top-[40%] lg:left-0 lg:top-[50%] lg:w-[25%]'
          data-aos='fade-up'
        />
        <NextImage
          src='/landing/whatsnew/botleft-cloud.png'
          width={1067}
          height={494}
          alt='cloud'
          className='absolute left-0 top-[50%] w-[40%]'
          data-aos='fade-up-right'
        />
        <NextImage
          src='/landing/whatsnew/clip-paper.png'
          width={284}
          height={63}
          alt='clip'
          className='absolute left-[2%] top-[28%] flex w-[30%] justify-end'
          data-aos='fade-down'
        />
        <div className='lg absolute left-[50%] top-[42%] z-10 w-[60%] translate-x-[-50%] translate-y-[-50%] sm:top-[43%] sm:w-[70%] md:top-[47%] lg:top-[50%] lg:w-[55%] xl:w-[40%]'>
          <Typography
            variant='t2'
            className='text-justify text-[10px] font-normal text-[#E864A5] sm:text-[14px] md:text-[18px] lg:text-[20px]'
            font='Helvetica'
            data-aos='fade-up'
          >
            Berbeda dengan tahun-tahun sebelumnya, ITS EXPO 2024 hadir
            membawakan inovasi baru untuk memikat audiens yang berguna untuk
            memperkenalkan potensi ITS kepada masyarakat luas. Pada tahun ini
            ITS EXPO 2024 mengangkat tema Chronicle Expedition. Arti Chronicle
            Expedition sendiri adalah perjalanan untuk menjelajahi masa ke masa.
            Dengan adanya ITS EXPO 2024, diharapkan menjadi cahaya baru dalam
            membawa keilmuan, kesenian, dan kebudayaan, serta menjadikan ITS
            EXPO tahun ini lebih baik dari tahun-tahun sebelumnya.
          </Typography>
        </div>
      </div>
    </section>
  );
}
