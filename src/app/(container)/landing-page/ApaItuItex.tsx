import Aos from 'aos';
import * as React from 'react';

import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';
import { cn } from '@/lib/utils';

export default function ApaItuItex() {
  React.useEffect(() => {
    Aos.init();
  }, []);

  return (
    <section className='relative flex min-h-[1024px] w-full flex-col items-center justify-center'>
      <NextImage
        src='/landing/apa-itu-its-expo/cloud-rt.png'
        width={1292}
        height={596}
        alt='itex2024'
        className='absolute right-0 top-0 w-[70%] lg:w-[50%]'
        data-aos='fade-left'
        data-aos-duration='500'
        data-aos-delay='100'
      />
      <NextImage
        src='/landing/apa-itu-its-expo/cloud-rb.png'
        width={1218}
        height={897}
        alt='itex2024'
        className='absolute bottom-0 right-0 w-[50%]'
        data-aos='fade-left'
        data-aos-duration='500'
        data-aos-delay='300'
      />
      <NextImage
        src='/landing/apa-itu-its-expo/cloud-lb.png'
        width={1234}
        height={596}
        alt='itex2024'
        className='absolute bottom-10 left-0 w-[50%] lg:bottom-32'
        data-aos='fade-right'
        data-aos-duration='500'
        data-aos-delay='100'
      />

      {/* paper description */}
      <div
        className={cn(
          'relative flex flex-col items-center justify-center lg:flex-row lg:items-start',
          'space-y-10 md:mb-72 md:space-y-16',
          'lg:mx-16 lg:-space-x-24 lg:space-y-52 xl:mr-32 xl:-space-x-40 2xl:-space-x-52',
        )}
      >
        <NextImage
          src='/landing/apa-itu-its-expo/title.png'
          width={1174}
          height={931}
          alt='itex2024'
          className='relative z-20 w-[70%] lg:w-[60%] xl:w-[50%] 2xl:w-[45%]'
          data-aos='zoom-out'
          data-aos-duration='500'
          data-aos-delay='500'
        />

        <NextImage
          src='/landing/apa-itu-its-expo/purple-star.png'
          width={792}
          height={761}
          alt='itex2024'
          className='absolute right-0 top-24 w-[40%] md:top-52 md:w-[40%] lg:-right-20 lg:-top-52 xl:-top-60'
          data-aos='fade-up'
          data-aos-duration='500'
          data-aos-delay='100'
        />
        <NextImage
          src='/landing/apa-itu-its-expo/yellow-star.png'
          width={449}
          height={439}
          alt='itex2024'
          className={cn(
            'absolute left-0 top-24 w-[30%] rotate-12 md:top-52 md:w-[25%]',
            'lg:-top-72 lg:left-auto lg:right-72 lg:rotate-0',
            'xl:-top-80 xl:right-80 2xl:right-96 2xl:w-[20%]',
          )}
          data-aos='fade-up'
          data-aos-duration='500'
          data-aos-delay='100'
        />

        {/* yellow paper */}
        <div className='relative w-[70%] pr-7 xl:w-[60%]'>
          <NextImage
            src='/landing/apa-itu-its-expo/yellow-paper.png'
            width={1837}
            height={1189}
            alt='itex2024'
            className={cn(
              'w-full scale-[1.5] md:scale-[1.4] lg:scale-[1.3] xl:scale-[1.2] 2xl:scale-100',
            )}
            data-aos='zoom-in'
            data-aos-duration='500'
            data-aos-delay='100'
          />

          {/* white paper */}
          <div className='absolute top-0 md:-top-10 2xl:top-0'>
            <div
              className={cn(
                'relative w-full rotate-2',
                'left-5 lg:w-full xl:left-20 xl:w-full 2xl:left-32 2xl:w-[85%]',
                'lg:flex lg:items-center lg:justify-center',
              )}
            >
              <NextImage
                src='/landing/apa-itu-its-expo/clip.png'
                width={574}
                height={572}
                alt='itex2024'
                className={cn(
                  'absolute -right-10 -top-16 z-20 w-[40%] max-[350px]:-top-14',
                  'md:-right-16 md:-top-28 lg:-right-10 lg:-top-16 lg:w-[30%]',
                )}
                data-aos='zoom-in'
                data-aos-duration='500'
                data-aos-delay='500'
              />
              <NextImage
                src='/landing/apa-itu-its-expo/clip.png'
                width={574}
                height={572}
                alt='itex2024'
                className={cn(
                  'absolute -bottom-16 -left-12 z-20 w-[40%] md:-bottom-24 md:-left-24 lg:hidden',
                )}
                data-aos='zoom-in'
                data-aos-duration='500'
                data-aos-delay='500'
              />
              <NextImage
                src='/landing/apa-itu-its-expo/pita-mobile.png'
                width={149}
                height={111}
                alt='itex2024'
                className={cn(
                  'absolute -bottom-12 -right-8 z-20 w-[40%] md:-bottom-16 md:-right-24 lg:hidden',
                )}
                data-aos='zoom-in'
                data-aos-duration='500'
                data-aos-delay='100'
              />
              <NextImage
                src='/landing/apa-itu-its-expo/tape-pita.png'
                width={149}
                height={111}
                alt='itex2024'
                className={cn(
                  'absolute -bottom-12 -right-20 z-20 hidden w-[40%] lg:block xl:-right-32',
                )}
                data-aos='zoom-out'
                data-aos-duration='500'
                data-aos-delay='100'
              />

              <NextImage
                src='/landing/apa-itu-its-expo/paper-mobile.png'
                width={549}
                height={561}
                alt='itex2024'
                className='w-full scale-[1.15] md:scale-100 lg:hidden'
                data-aos='zoom-in'
                data-aos-duration='500'
                data-aos-delay='300'
              />
              <NextImage
                src='/landing/apa-itu-its-expo/paper.png'
                width={1528}
                height={922}
                alt='itex2024'
                className='hidden w-full lg:block'
                data-aos='zoom-in'
                data-aos-duration='500'
                data-aos-delay='300'
              />

              <Typography
                variant='b2'
                className={cn(
                  'absolute -top-2 w-[95%] px-3 py-2 text-justify text-xs text-typo-colorful-blue lg:top-auto',
                  'max-[350px]:text-[10px] max-[350px]:leading-[15px]',
                  'md:p-10 md:text-2xl lg:w-full',
                  'lg:pl-16 lg:pr-24 lg:text-base xl:text-xl',
                )}
                data-aos='zoom-out'
                data-aos-duration='500'
                data-aos-delay='100'
              >
                <span className='font-bold'>ITS EXPO</span> merupakan wadah
                kolaborasi serta standarisasi yang mencakup beberapa aspek yang
                menggabungkan antara unsur seni, ilmu, dan budaya. Tahun ini
                merupakan tahun ke-12 yang diselenggarakan oleh Keluarga
                Mahasiswa ITS Surabaya. ITS EXPO 2024 merupakan suatu bentuk
                harapan sekaligus apresiasi kepada Keluarga Mahasiswa ITS (KM
                ITS) untuk dapat mengekspresikan dirinya dengan menunjukkan dan
                menampilkan hasil karya dan inovasi yang telah dikembangkan
                dalam kurun waktu yang tertentu.
              </Typography>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
