import ScrollButton from '@/app/gala-premiere/component/ScrollButton';
import PrimaryLink from '@/components/links/PrimaryLink';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function GalaPremierHero() {
  return (
    <div className='relative flex min-h-screen items-center justify-center overflow-x-hidden bg-gradient-to-b from-lime-green-400 to-light-blue-500 py-20'>
      <div className='relative z-50 flex flex-col items-center justify-center'>
        <NextImage
          src='/gala-premier/hero.png'
          alt='hero'
          width={938}
          height={517}
          className='relative z-40 -translate-y-10 max-lg:w-[700px] max-md:w-[500px] max-sm:w-[400px]'
        />
        <NextImage
          src='/gala-premier/flower1.png'
          alt='flower'
          width={408}
          height={351}
          className='absolute -bottom-[20%] -left-[8%] w-[35%] lg:-left-[14%]'
        />
        <NextImage
          src='/gala-premier/flower2.png'
          alt='flower'
          width={370}
          height={300}
          className='top- absolute -right-[5%] -top-[40%] w-[30%] sm:-top-[30%] md:-top-[15%]'
        />
        <NextImage
          src='/gala-premier/flower3.png'
          alt='flower'
          width={397}
          height={377}
          className='absolute -left-[3%] top-[5%] z-10 w-[40%] md:w-[30%] lg:-left-[10%] lg:w-[40%]'
        />
        <NextImage
          src='/gala-premier/flower4.png'
          alt='flower'
          width={312}
          height={303}
          className='absolute bottom-5 right-10 z-10 w-[35%] sm:-bottom-[5%] md:w-[25%] lg:-bottom-[10%] lg:right-0 lg:w-[35%]'
        />
        <div className='absolute bottom-0 right-0 z-50 w-fit -translate-x-10 -rotate-12 bg-pink-500 px-1.5 py-0.5 max-sm:translate-y-2 sm:-translate-x-10 sm:translate-y-2 md:-translate-x-10 md:translate-y-10 md:px-3 md:py-1 lg:-translate-x-14'>
          <NextImage
            src='/convex/register/sticker.png'
            alt='sticker'
            width={146}
            height={45}
            className='absolute z-40 -mt-4 ml-8 w-[146px] max-md:w-[80px] max-sm:w-[50px] md:-mt-8'
          />
          <Typography
            as='h3'
            variant='t1'
            weight='bold'
            className='text-center text-xs text-blue-50'
          >
            19 October 2024, 18:00
            <br /> @ Pascasarjana
            <br />{' '}
            <PrimaryLink
              href='https://its.id/m/RSVPGalaPremiere'
              className='text-xs md:text-[22px]'
            >
              &raquo; RSVP only! &laquo;
            </PrimaryLink>
          </Typography>
        </div>
      </div>
      <NextImage
        src='/gala-premier/cloud1.png'
        alt='cloud'
        width={594}
        height={770}
        className='absolute bottom-0 right-0 z-0 w-[20%]'
      />
      <NextImage
        src='/gala-premier/cloud2.png'
        alt='cloud'
        width={2524}
        height={1758}
        className='absolute bottom-0 left-0 z-0 w-[70%]'
      />
      <NextImage
        src='/gala-premier/cloud3.png'
        alt='cloud'
        width={1440}
        height={968}
        className='absolute right-0 top-0 z-0 w-[50%]'
      />
      <ScrollButton />
    </div>
  );
}
