import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function Description() {
  return (
    <section
      className='relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-[#D8ECF0] to-[#D7CEE4] py-40'
      id='description'
    >
      <div className='relative z-50 mx-5 flex max-w-[1156px] flex-col items-center justify-center gap-5 border-4 border-yellow-900 bg-tomato-green-800 bg-cover p-4 sm:mx-20 md:mx-40 md:gap-8 md:border-8 md:p-6'>
        <div className='flex w-full items-center justify-center lg:justify-between'>
          <NextImage
            src='/convex/description/sticker1.png'
            alt='sticker'
            width={256}
            height={249}
            className='w-[20%] max-lg:hidden'
            data-aos='zoom-in'
            data-aos-delay='200'
            data-aos-duration='1000'
            data-aos-anchor='#description'
          />
          <NextImage
            src='/convex/description/convex.png'
            alt='convex'
            width={603}
            height={190}
            className='flex h-auto w-[290px] px-5 md:w-[603px]'
            data-aos='zoom-in'
            data-aos-duration='1200'
            data-aos-anchor='#description'
          />
          <NextImage
            src='/convex/description/sticker2.png'
            alt='sticker'
            width={203}
            height={225}
            className='w-[25%] max-lg:hidden'
            data-aos='zoom-in'
            data-aos-delay='200'
            data-aos-duration='1000'
            data-aos-anchor='#description'
          />
        </div>
        <Typography
          variant='h3'
          weight='medium'
          className='text-justify text-sm text-typo-normal-white'
          data-aos='zoom-in-up'
          data-aos-duration='1200'
          data-aos-anchor='#description'
        >
          Salah satu rangkaian acara pre-event kedua ITS EXPO 2024. Convex
          merupakan suatu konsep acara yang membawakan pengalaman bermain dan
          menjelajah warna. Perjalanan penemuan kreativitas seseorang ditemani
          oleh warna-warni medium seni dalam wahana interaktif yang disuguhkan
          oleh ITS EXPO 2024. Acara ini terdiri dari beberapa jenis seni, yaitu
          seni rupa murni dan seni rupa terapan. Seni rupa murni akan dibawakan
          di main event (live painting) dan seni rupa terapan diterapkan di
          workshops.
        </Typography>
        <NextImage
          src='/convex/description/group1.png'
          alt='butterfly'
          width={384}
          height={398}
          className='absolute -left-[10%] -top-[40%] z-[60] h-auto w-[169px] md:-top-[20%] lg:-left-[20%] lg:-top-[40%] lg:w-[384px]'
          data-aos='fade-right'
          data-aos-delay='200'
          data-aos-duration='1000'
          data-aos-anchor='#description'
        />
        <NextImage
          src='/convex/description/group2.png'
          alt='group'
          width={416}
          height={490}
          className='absolute -right-[5%] -top-[25%] z-[60] w-[117px] md:-top-[20%] lg:-right-[20%] lg:-top-[40%] lg:w-[416px]'
          data-aos='fade-left'
          data-aos-delay='100'
          data-aos-duration='1000'
          data-aos-anchor='#description'
        />
      </div>

      <NextImage
        src='/convex/description/cloud1.png'
        alt='cloud'
        width={755}
        height={518}
        className='absolute bottom-0 left-0 z-0 h-auto w-[222px] md:w-[755px]'
        data-aos='fade-up-right'
        data-aos-delay='500'
        data-aos-duration='1000'
        data-aos-anchor='#description'
      />
      <NextImage
        src='/convex/description/cloud2.png'
        alt='cloud'
        width={772}
        height={479}
        className='absolute bottom-0 right-0 z-0 h-auto w-[237px] md:w-[772px]'
        data-aos='fade-up-left'
        data-aos-delay='300'
        data-aos-duration='1000'
        data-aos-anchor='#description'
      />
      <NextImage
        src='/convex/description/cloud3.png'
        alt='cloud'
        width={579}
        height={383}
        className='absolute right-0 top-10 z-0 h-auto w-[227px] md:w-[579px]'
        data-aos='fade-up-left'
        data-aos-delay='300'
        data-aos-duration='1000'
        data-aos-anchor='#description'
      />
    </section>
  );
}
