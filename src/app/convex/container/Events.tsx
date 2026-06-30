'use client';

import AOS from 'aos';
import React, { useState } from 'react';

import PrimaryLink from '@/components/links/PrimaryLink';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';
import { cn } from '@/lib/utils';

export default function Events() {
  const [option, setOption] = useState(1);

  React.useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  return (
    <div className='relative'>
      <section className='relative w-full overflow-hidden bg-gradient-to-b from-[#D7CEE4] to-[#A0DDCD]'>
        <div className='relative h-full w-full' id='livepainting'>
          <NextImage
            src='/convex/livepainting/texture.png'
            width={1440}
            height={1024}
            alt='texture'
            className='absolute top-0 z-0 h-full w-full max-md:hidden'
            imgClassName='w-full h-full'
            priority
          />
          <NextImage
            src='/convex/livepainting/mobiletexture.png'
            width={1440}
            height={1024}
            alt='texture'
            className='absolute top-0 z-0 h-full w-full md:hidden'
            imgClassName='w-full h-full'
            priority
          />
          <NextImage
            src='/convex/livepainting/leftspiral.png'
            width={1440}
            height={1024}
            alt='CONVEX'
            className='absolute left-0 top-[22px] z-10 w-[18%] max-sm:w-1/4'
            data-aos='fade-right'
            data-aos-duration='1000'
            data-aos-anchor='#livepainting'
          />
          <NextImage
            src='/convex/livepainting/lefttopcloud.png'
            width={1440}
            height={1024}
            alt='CONVEX'
            className='absolute left-0 top-[11%] z-20 w-1/5'
            data-aos='fade-right'
            data-aos-duration='1000'
            data-aos-delay='300'
            data-aos-anchor='#livepainting'
          />
          <NextImage
            src='/convex/livepainting/rightbotcloud.png'
            width={1440}
            height={1024}
            alt='CONVEX'
            className='absolute bottom-[18%] right-0 z-20 w-[16.5%]'
            data-aos='fade-left'
            data-aos-delay='200'
            data-aos-duration='1000'
            data-aos-anchor='#livepainting'
          />
          <NextImage
            src='/convex/livepainting/rightbotflower.png'
            width={1440}
            height={1024}
            alt='CONVEX'
            className='absolute bottom-0 right-0 z-50 w-1/4 max-lg:w-1/5 max-[450px]:-right-16 max-[450px]:w-[60%]'
            data-aos='fade-up-left'
            data-aos-duration='1000'
            data-aos-anchor='#livepainting'
          />
          <NextImage
            src='/convex/livepainting/rightspiral.png'
            width={1440}
            height={1024}
            alt='CONVEX'
            className='absolute right-0 top-0 z-10 w-[21%] max-sm:w-1/3'
            data-aos='fade-left'
            data-aos-delay='100'
            data-aos-duration='1000'
            data-aos-anchor='#livepainting'
          />
          <NextImage
            src='/convex/livepainting/mobilecloud.png'
            width={420}
            height={616}
            alt='CONVEX'
            className='absolute right-0 top-0 z-0 lg:hidden'
          />
          <div className='relative z-40 flex h-full flex-col items-center gap-[200px] pb-[125px] pt-[100px] max-md:gap-[100px] max-md:pb-[46px] max-md:pt-[68px]'>
            <Typography
              variant='d2'
              font='Helvetica-Bubble'
              weight='regular'
              className='px-4 text-center tracking-[0.3em] text-typo-colorful-blue max-md:text-[48px]'
              data-aos='zoom-in'
              data-aos-duration='1000'
              data-aos-anchor='#livepainting'
            >
              OUR EVENT
            </Typography>
            <div className='relative flex w-[69%] gap-5 border-[6px] border-dashed border-[#E864A5] bg-[#D0DF5D] p-10 max-lg:flex-col max-md:border-[3px] max-md:p-5'>
              <div className='flex-1'>
                <Typography
                  variant='h4'
                  weight='regular'
                  className='text-[#28479E] max-md:text-[14px] max-md:leading-[14px]'
                  data-aos='zoom-in'
                  data-aos-duration='1500'
                  data-aos-anchor='#livepainting'
                >
                  Live Painting merupakan kegiatan di mana seorang seniman
                  melukis secara langsung di depan penonton. Bergabunglah dalam
                  pengalaman yang tidak terlupakan di acara Live Painting, di
                  mana seni dan kreativitas berpadu dalam pertunjukan yang
                  memukau. Saksikan para seniman berbakat menciptakan karya seni
                  yang menakjubkan secara langsung di depan mata anda. Sebuah
                  kesempatan langka untuk menyaksikan proses kreatif yang
                  dinamis, saat setiap sapuan kuas dan warna yang dipilih
                  mengungkapkan ide dan emosi yang mendalam.
                </Typography>
              </div>
              <div className='h-full items-stretch max-lg:hidden'>
                <NextImage
                  src='/convex/livepainting/live-painting.jpg'
                  width={292}
                  height={324}
                  alt='CONVEX'
                  className='mb-2 flex h-[324px] items-center overflow-hidden rounded-[16.78px] object-contain'
                  data-aos='zoom-in'
                  data-aos-duration='1500'
                  data-aos-anchor='#livepainting'
                />
              </div>
              <div className='flex justify-center'>
                <NextImage
                  src='/convex/livepainting/live-painting.jpg'
                  width={276}
                  height={153}
                  alt='CONVEX'
                  className='mb-2 flex h-[153px] items-center overflow-hidden rounded-[11.91px] lg:hidden'
                  data-aos='zoom-in'
                  data-aos-duration='1500'
                  data-aos-anchor='#livepainting'
                />
              </div>
              <NextImage
                src='/convex/livepainting/livepainting.png'
                width={1100}
                height={456}
                alt='CONVEX'
                className='z-60 absolute -left-[175px] -top-[175px] w-[550px] max-lg:-left-[125px] max-lg:-top-[120px] max-lg:w-[400px] max-md:-top-[80px] max-md:left-1/2 max-md:-ml-6 max-md:max-w-[250px] max-md:-translate-x-1/2'
                data-aos='zoom-in'
                data-aos-duration='1500'
                data-aos-anchor='#livepainting'
              />
              <NextImage
                src='/convex/livepainting/leftbottom.png'
                width={400}
                height={600}
                alt='CONVEX'
                className='absolute -left-[150px] -z-10 w-full max-md:-left-[120px] max-md:top-1/2 max-md:-translate-y-1/2 md:-bottom-[90px]'
                data-aos='zoom-in'
                data-aos-duration='1500'
                data-aos-anchor='#livepainting'
              />
              <NextImage
                src='/convex/livepainting/flowerbg.png'
                width={420}
                height={616}
                alt='CONVEX'
                className='absolute -right-[125px] -z-10 max-md:-right-[155px] max-md:-top-[100px] max-md:w-[90%] md:top-1/2 md:-translate-y-1/2'
                data-aos='zoom-in'
                data-aos-duration='1500'
                data-aos-anchor='#livepainting'
              />
              <NextImage
                src='/convex/livepainting/leftbottomfront.png'
                width={240}
                height={240}
                alt='CONVEX'
                className='absolute -bottom-[90px] -left-[150px] z-30 w-full max-lg:w-3/4 max-md:-bottom-[30px] max-md:-left-[75px] max-md:w-[30%] max-sm:bottom-12 max-sm:flex max-[450px]:-left-[65px] max-[450px]:w-1/2'
                data-aos='zoom-in'
                data-aos-duration='1500'
                data-aos-anchor='#livepainting'
              />

              <NextImage
                src='/convex/livepainting/rightflower.png'
                width={150}
                height={157}
                alt='CONVEX'
                className='absolute z-10 max-lg:hidden max-md:-right-[10px] max-md:bottom-[100px] max-md:w-1/4 max-sm:flex md:-right-[65px] md:top-0'
                data-aos='zoom-in'
                data-aos-duration='1500'
                data-aos-anchor='#livepainting'
              />
            </div>
          </div>
        </div>
      </section>
      <section
        className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#A0DDCD] to-[#F0F4CE] py-20'
        id='workshop'
      >
        <div className='relative'>
          <NextImage
            src='/convex/workshops/workshops.png'
            alt='workshop'
            width={415}
            height={209}
            className='relative z-40 h-auto w-[216px] md:w-[415px]'
            data-aos='zoom-in'
            data-aos-duration='1000'
            data-aos-anchor='#workshop'
          />
          <NextImage
            src='/convex/workshops/02.png'
            alt='02'
            width={228}
            height={228}
            className='absolute -left-[30%] -top-[10%] z-20 h-auto w-[118px] md:w-[228px]'
            data-aos='zoom-in'
            data-aos-duration='1000'
            data-aos-anchor='#workshop'
          />
        </div>
        <div className='relative z-40 mx-5 max-w-[1300px] md:mx-20 lg:mx-40'>
          <div
            className='mt-10 flex flex-col overflow-hidden rounded-lg bg-light-blue-100 ring-2 ring-info-dark md:flex-row md:rounded-[20px]'
            data-aos='fade-up'
            data-aos-duration='1000'
            data-aos-anchor='#workshop'
          >
            <button
              onClick={() => setOption(1)}
              className={cn(
                'w-full rounded-lg px-3 py-2.5 text-info-dark md:rounded-[20px] md:px-8 md:py-5',
                option === 1 && 'bg-info-dark text-light-blue-100',
              )}
            >
              <Typography
                variant='h3'
                font='Helvetica-Bubble'
                className={cn(
                  'text-base text-info-dark',
                  option === 1 && 'text-light-blue-100',
                )}
              >
                Painting gypsum workshop
              </Typography>
            </button>
            <button
              onClick={() => setOption(2)}
              className={cn(
                'w-full rounded-lg px-3 py-2.5 text-info-dark md:rounded-[20px] md:px-8 md:py-5',
                option === 2 && 'bg-info-dark text-light-blue-100',
              )}
            >
              <Typography
                variant='h3'
                font='Helvetica-Bubble'
                className={cn(
                  'text-base text-info-dark',
                  option === 2 && 'text-light-blue-100',
                )}
              >
                Chunkybag workshop
              </Typography>
            </button>
            <button
              onClick={() => setOption(3)}
              className={cn(
                'w-full rounded-lg px-3 py-2.5 text-info-dark md:rounded-[20px] md:px-8 md:py-5',
                option === 3 && 'bg-info-dark text-light-blue-100',
              )}
            >
              <Typography
                variant='h3'
                font='Helvetica-Bubble'
                className={cn(
                  'text-base text-info-dark',
                  option === 3 && 'text-light-blue-100',
                )}
              >
                Pandora bracelet workshop
              </Typography>
            </button>
          </div>

          <div
            className='relative z-40 mt-7 flex flex-col-reverse items-center gap-4 bg-light-blue-50 px-5 py-6 shadow-2xl md:p-8 lg:flex-row lg:gap-16'
            data-aos='fade-up'
            data-aos-delay='300'
            data-aos-duration='1500'
            data-aos-anchor='#workshop'
          >
            <div className='flex w-full items-end justify-end lg:hidden'>
              <NextImage
                src='/convex/workshops/hole.png'
                alt='holes'
                width={132}
                height={16}
              />
            </div>
            <div className='lg:basis-3/4'>
              <Typography
                variant='h3'
                className='text-typo-colorful-blue'
                data-aos='fade-up'
                data-aos-delay='500'
                data-aos-duration='1000'
                data-aos-anchor='#workshop'
              >
                {option === 1 && (
                  <>
                    Nikmati pengalaman seru piknik sambil melukis gypsum
                    ditemani dengan penampilan live painting dari seniman
                    profesional. Kegiatan ini menggabungkan relaksasi dan
                    kreativitas di alam terbuka, menjadikan momen piknik semakin
                    berkesan. Dengan latar belakang suasana alam dan hiburan
                    visual dari seniman yang sedang melukis, peserta akan
                    semakin terinspirasi untuk menghasilkan karya seni mereka
                    sendiri. Acara ini cocok untuk segala usia dan tingkat
                    keterampilan, dari pemula hingga yang sudah mahir. Siapkan
                    kreativitasmu dan bawa pulang karya seni hasil karyamu
                    sendiri!
                  </>
                )}
                {option === 2 && (
                  <>
                    Ikuti workshop membuat Chunkybag yang unik dan fashionable
                    dari benang tebal! Dalam workshop ini, kamu akan diajari
                    langkah demi langkah untuk menciptakan tas bergaya modern
                    dengan teknik merajut benang chunky. Selain mendapatkan
                    keterampilan baru, peserta juga akan membawa pulang tas
                    hasil kreasi sendiri yang bisa menjadi aksesori menarik atau
                    hadiah spesial untuk orang tersayang. Jangan lewatkan
                    kesempatan untuk berkreasi dan menambah koleksi tas
                    handmade-mu!
                  </>
                )}
                {option === 3 && (
                  <>
                    Workshop Gelang ala Pandora merupakan workshop yang
                    memberikan pengalaman seru untuk membuat gelang elegan dan
                    fashionable terinspirasi dari gaya Pandora. Dalam workshop
                    ini, kamu akan diajari langkah demi langkah untuk merangkai
                    gelang menggunakan berbagai charm dan material berkualitas.
                    Selain mempelajari teknik merangkai yang mudah, kamu juga
                    akan membawa pulang gelang hasil kreasimu sendiri yang bisa
                    menjadi aksesoris cantik atau hadiah istimewa. Jangan
                    lewatkan kesempatan untuk berkreasi dan menambah koleksi
                    aksesoris handmade-mu!
                  </>
                )}
              </Typography>
              <div
                className='mt-5 lg:mt-8'
                data-aos='fade-up'
                data-aos-delay='500'
                data-aos-duration='1000'
                data-aos-anchor='#workshop'
              >
                <PrimaryLink
                  href='https://its.id/m/GBCONVEX'
                  variant='info'
                  className='decoration-typo-colorful-blue'
                >
                  <Typography
                    variant='h4'
                    className='font-semibold text-typo-colorful-blue'
                  >
                    📎 Cek info lebih lanjut di sini!
                  </Typography>
                </PrimaryLink>
              </div>
            </div>
            <div className='flex flex-col items-center justify-between gap-11 lg:basis-1/4'>
              {option === 1 && (
                <NextImage
                  src='/convex/workshops/gypsum.jpg'
                  alt='painting'
                  width={273}
                  height={341}
                  className='flex h-[200px] w-full items-center overflow-hidden rounded-lg md:w-full lg:h-[273px] lg:w-[273px]'
                />
              )}
              {option === 2 && (
                <NextImage
                  src='/convex/workshops/chunkybag.jpg'
                  alt='painting'
                  width={273}
                  height={341}
                  className='flex h-[200px] w-full items-center overflow-hidden rounded-lg md:w-full lg:h-[273px] lg:w-[273px]'
                />
              )}
              {option === 3 && (
                <NextImage
                  src='/convex/workshops/pandora.jpg'
                  alt='painting'
                  width={273}
                  height={341}
                  className='flex h-[200px] w-full items-center overflow-hidden rounded-lg md:w-full lg:h-[273px] lg:w-[273px]'
                />
              )}

              <NextImage
                src='/convex/workshops/hole.png'
                alt='holes'
                width={270}
                height={33}
                className='max-lg:hidden'
              />
            </div>
          </div>
          <NextImage
            src='/convex/workshops/bintang1.png'
            alt='bintang'
            width={168}
            height={265}
            className='absolute -bottom-[20%] -left-[15%] z-50 h-auto w-[159px] max-lg:-rotate-45 lg:-bottom-5 lg:w-[168px] xl:-left-[10%]'
            data-aos='fade-down-left'
            data-aos-duration='1000'
            data-aos-anchor='#workshop'
          />
          <NextImage
            src='/convex/workshops/bintang2.png'
            alt='bintang'
            width={109}
            height={109}
            className='absolute -right-[3%] top-[25%] z-50 w-[40px] md:-right-[7%] md:top-[20%] md:w-[109px]'
            data-aos='fade-up-right'
            data-aos-duration='1000'
            data-aos-anchor='#workshop'
          />
          <NextImage
            src='/convex/workshops/butterfly.png'
            alt='kupukupu'
            width={137}
            height={183}
            className='absolute -right-[7%] -top-[6%] z-50 h-auto w-[82px] lg:-top-[15%] lg:w-[137px]'
            data-aos='fade-left'
            data-aos-duration='1000'
            data-aos-anchor='#workshop'
          />
        </div>
        <NextImage
          src='/convex/workshops/bunga1.png'
          alt='bunga'
          width={523}
          height={468}
          className='absolute bottom-0 left-0 z-10 h-auto w-[399px] lg:w-[523px]'
          data-aos='fade-up-right'
          data-aos-duration='1000'
          data-aos-anchor='#workshop'
        />
        <NextImage
          src='/convex/workshops/bunga2.png'
          alt='bunga'
          width={437}
          height={369}
          className='absolute bottom-10 right-0 z-10 h-auto w-[321px] lg:w-[437px]'
          data-aos='fade-up-left'
          data-aos-duration='1000'
          data-aos-anchor='#workshop'
        />
        <NextImage
          src='/convex/workshops/bunga3.png'
          alt='bunga'
          width={399}
          height={687}
          className='absolute -left-[20%] top-10 z-10 h-auto w-[273px] lg:left-0 lg:w-[399px]'
          data-aos='fade-up-right'
          data-aos-delay='200'
          data-aos-duration='1000'
          data-aos-anchor='#workshop'
        />
        <NextImage
          src='/convex/workshops/bunga4.png'
          alt='bunga'
          width={523}
          height={468}
          className='absolute -right-[10%] top-14 z-10 h-auto w-[399px] lg:right-0 lg:w-[523px]'
          data-aos='fade-up-left'
          data-aos-duration='1000'
          data-aos-anchor='#workshop'
        />
      </section>
      <NextImage
        src='/convex/workshops/cloud.png'
        alt='clouds'
        width={1963}
        height={965}
        className='absolute top-[35%] z-0 w-full md:top-[40%] lg:top-[40%] xl:top-[35%]'
        data-aos='fade-up'
        data-aos-duration='1000'
        data-aos-anchor='#workshop'
      />
    </div>
  );
}
