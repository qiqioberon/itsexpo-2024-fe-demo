'use client';

import NextImage from '@/components/NextImage';
import { TimelineGIGS } from '@/lib/contents/landing/gigs';

import TimelineBox from '../components/TimelineBox';

export default function GIGSTimeline() {
  return (
    <section className='relative w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#C5B7D8] to-[#F7CEE2]'>
      <div id='timeline'>
        <NextImage
          src='/gigs/tl-cloud-kananatas.png'
          width={476}
          height={326}
          alt='cloud'
          className='absolute right-0 top-0 flex w-[40%] justify-end'
          data-aos='fade-left'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-cloud-kanantengah.png'
          width={312}
          height={383}
          alt='cloud'
          className='absolute right-0 top-[20%] flex w-[40%] justify-end'
          data-aos='fade-left'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-cloud-kananbawah.png'
          width={454}
          height={416}
          alt='cloud'
          className='absolute right-0 top-[18%] flex w-[40%] justify-end'
          data-aos='fade-left'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-star-kecilkanan.png'
          width={126}
          height={127}
          alt='star'
          className='absolute right-[23%] top-[21%] flex w-[10%] justify-end md:right-[15%] md:top-[15%] md:w-[40%]'
          data-aos='fade-left'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-star-besarkanan.png'
          width={234}
          height={285}
          alt='star'
          className='absolute -right-[3%] top-[20%] flex w-[30%] justify-end md:right-0 md:top-[20%] md:w-[40%]'
          data-aos='fade-left'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-tangkaibunga.png'
          width={342}
          height={26}
          alt='tangkai'
          className='absolute right-0 top-0 flex w-[30%] justify-end'
          data-aos='fade-left'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-ellipse.png'
          width={583}
          height={707}
          alt='ellipse'
          className='absolute left-0 top-[20%] w-[40%] md:top-0'
          data-aos='fade-right'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-star-besarkiri.png'
          width={216}
          height={183}
          alt='star'
          className='absolute left-[3%] top-[21%] w-[18%] md:left-[8%] md:top-[8%] md:w-[40%]'
          data-aos='fade-right'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-star-kecilkiri.png'
          width={92}
          height={89}
          alt='star'
          className='absolute left-[1%] top-[16%] w-[8%] md:left-[18%] md:top-0 md:w-[40%]'
          data-aos='fade-right'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-cloud-kiriatas.png'
          width={482}
          height={518}
          alt='ellipse'
          className='absolute left-0 top-[23%] w-[40%] md:top-[15%]'
          data-aos='fade-right'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-bunga.png'
          width={272}
          height={410}
          alt='bunga'
          className='absolute bottom-0 left-0 w-[30%]'
          data-aos='fade-right'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-abstrak-kiribawah.png'
          width={629}
          height={820}
          alt='abstrak'
          className='absolute -bottom-[7%] left-0 w-[55%] md:-bottom-[20%] md:w-[35%]'
          data-aos='fade-right'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-abstrak-kananbawah.png'
          width={861}
          height={975}
          alt='abstrak'
          className='absolute -bottom-[5%] right-0 flex w-[60%] justify-end md:-bottom-[30%]'
          data-aos='fade-left'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
        <NextImage
          src='/gigs/tl-bunga-kuning.png'
          width={143}
          height={144}
          alt='bunga'
          className='absolute bottom-[1%] left-[15%] w-[25%] md:bottom-[8%] md:left-[15%] md:w-[35%]'
          data-aos='fade-right'
          data-aos-duration='500'
          data-aos-anchor='#timeline'
        />
      </div>
      <div className='mb-20 flex w-full justify-center pt-11'>
        <NextImage
          src='/gigs/tl-title.png'
          width={456}
          height={245}
          alt='title'
          className='flex w-[60%] justify-center md:w-full'
          data-aos='fade-up'
        />
      </div>
      <div className='relative overflow-x-hidden pb-52 md:px-16 md:pb-80'>
        <div className='relative mx-auto flex items-center justify-center lg:overflow-x-auto'>
          <div
            className='scrollbar-thin relative flex flex-row items-center justify-center py-8 lg:flex-col lg:overflow-x-auto'
            id='scrollbar'
            data-aos='fade-up'
          >
            <style jsx>{`
              #scrollbar::-webkit-scrollbar-track {
                -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1);
                border-radius: 10px;
                background-color: rgba(255, 255, 255, 0.2);
              }

              #scrollbar::-webkit-scrollbar {
                height: 0.75vh;
                border-radius: 10px;
              }

              #scrollbar::-webkit-scrollbar-thumb {
                border-radius: 10px;
                -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1);
                background-color: #37419a;
              }

              #scrollbar::-webkit-scrollbar-thumb:hover {
                border-radius: 10px;
                -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1);
                background-color: #d62929;
                background-image: -webkit-linear-gradient(
                  0deg,
                  #f7cee2 0%,
                  #d8ecf0 25%,
                  #c5b7d8 60%,
                  #f7cee2 100%
                );
              }
            `}</style>
            <div className='flex flex-col gap-20 lg:flex-row lg:max-xl:ml-44 2xl:mr-44'>
              {TimelineGIGS.filter((t, index) => index % 2 === 0).map(
                (t, index) => (
                  <TimelineBox
                    key={index}
                    date={t.date}
                    desc={t.desc}
                    iconSrc={t.iconSrc}
                    index={t.index}
                  />
                ),
              )}
            </div>
            <div className='absolute h-full w-1 rounded bg-blue-500 lg:ml-80 lg:h-1 lg:w-[120%] xl:ml-52 xl:w-full 2xl:ml-0'></div>
            <div className='flex flex-col gap-20 max-lg:mt-40 lg:ml-[500px] lg:flex-row xl:ml-96 2xl:ml-44'>
              {TimelineGIGS.filter((t, index) => index % 2 === 1).map(
                (t, index) => (
                  <TimelineBox
                    key={index}
                    index={t.index}
                    date={t.date}
                    desc={t.desc}
                    iconSrc={t.iconSrc}
                  />
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
