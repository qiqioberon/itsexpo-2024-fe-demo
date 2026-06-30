import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function Sponsors() {
  return (
    <div className='relative flex min-h-screen flex-col items-center justify-center py-20'>
      <div className='relative'>
        <NextImage
          src='/landing/sponsor/sponsor.png'
          alt='sponsor'
          width={925}
          height={199}
          className='relative z-50 h-auto w-[321px] md:w-[600px] lg:w-[925px]'
          data-aos='fade-up'
          data-aos-duration='240'
          id='sponsor'
        />
        <div className='absolute left-0 top-0 z-0 flex -translate-x-5 -translate-y-6 -rotate-2 items-center justify-center md:-translate-x-20 md:-translate-y-14'>
          <div
            className='relative flex items-center justify-center'
            data-aos='fade-up'
            data-aos-duration='240'
            data-aos-anchor='#sponsor'
          >
            <NextImage
              src='/landing/sponsor/frame.png'
              alt='frame'
              width={599}
              height={66}
              className='h-auto w-[230px] md:w-[599px]'
            />
            <Typography
              variant='h3'
              font='Helvetica-Bubble'
              className='absolute -rotate-2 text-xs text-lime-green-50'
            >
              Special Thanks To Our
            </Typography>
          </div>
        </div>
        <NextImage
          src='/landing/sponsor/butterfly.png'
          alt='butterfly'
          width={151}
          height={210}
          className='absolute right-0 top-0 z-30 h-auto w-[70px] -translate-y-14 translate-x-14 max-sm:hidden md:w-[151px] md:-translate-y-24 md:translate-x-24'
          data-aos='fade-up'
          data-aos-duration='240'
          data-aos-anchor='#sponsor'
        />
        <NextImage
          src='/landing/sponsor/star.png'
          alt='star'
          width={166}
          height={165}
          className='absolute bottom-0 left-0 z-30 h-auto w-[60px] -translate-x-14 translate-y-2 max-sm:hidden md:w-[166px] md:-translate-x-32'
          data-aos='fade-up'
          data-aos-duration='240'
          data-aos-anchor='#sponsor'
        />
      </div>
      {/* Sponsors */}
      <div className='relative z-50 flex flex-col items-center justify-center'>
        <NextImage
          src='/landing/sponsor/ikoma.png'
          alt='ikoma its'
          width={447}
          height={278}
          className='h-auto w-[282px] md:w-[447px]'
          data-aos='fade-up'
          data-aos-duration='240'
        />
        <div
          className='flex flex-col flex-wrap items-center justify-center gap-5 lg:flex-row lg:px-10'
          data-aos='fade-up'
          data-aos-duration='240'
        >
          <NextImage
            src='/landing/sponsor/bankjatim.png'
            alt='bank jatim'
            width={334}
            height={77}
            className='h-auto w-[182px] md:w-[334px]'
          />
          <NextImage
            src='/landing/sponsor/citilink.png'
            alt='citilink'
            width={318}
            height={62}
            className='h-auto w-[173px] md:w-[318px]'
          />
          <NextImage
            src='/landing/sponsor/pelindo.png'
            alt='pelindo'
            width={378}
            height={77}
            className='h-auto w-[206px] md:w-[378px]'
          />
        </div>
        <div
          className='mt-6 flex flex-col items-center gap-6 md:mt-4 md:flex-row md:gap-10'
          data-aos='fade-up'
          data-aos-duration='240'
        >
          <NextImage
            src='/landing/sponsor/pln.png'
            alt='pln'
            width={238}
            height={93}
            className='h-auto w-[110px] md:w-[238px]'
          />
          <div className='flex items-center gap-1.5'>
            <NextImage
              src='/landing/sponsor/im3.png'
              alt='im3'
              width={68}
              height={37}
              className='h-auto w-[47px] md:w-[68px]'
            />
            <NextImage
              src='/landing/sponsor/pama.png'
              alt='pama'
              width={38}
              height={50}
              className='h-auto w-[26px] md:w-[38px]'
            />
            <NextImage
              src='/landing/sponsor/badak.png'
              alt='badak lng'
              width={50}
              height={50}
              className='h-auto w-[35px] md:w-[50px]'
            />
          </div>
        </div>
      </div>

      <NextImage
        src='/landing/sponsor/cloud1.png'
        alt='cloud'
        width={1170}
        height={860}
        className='absolute bottom-0 left-0 z-0 h-auto w-[30%]'
        data-aos='fade-up'
        data-aos-duration='240'
        data-aos-anchor='#sponsor'
      />

      <NextImage
        src='/landing/sponsor/cloud2.png'
        alt='cloud'
        width={1772}
        height={1019}
        className='absolute right-0 top-0 z-0 h-auto w-[40%]'
        data-aos='fade-up'
        data-aos-duration='240'
        data-aos-anchor='#sponsor'
      />
      <NextImage
        src='/landing/sponsor/flower1.png'
        alt='flower'
        width={246}
        height={247}
        className='absolute bottom-10 right-10 h-auto w-[80px] md:bottom-5 md:right-5 md:w-[180px] lg:bottom-10 lg:right-10 lg:w-[246px]'
        data-aos='fade-up'
        data-aos-duration='240'
        data-aos-anchor='#sponsor'
      />
      <NextImage
        src='/landing/sponsor/flower2.png'
        alt='flower'
        width={294}
        height={244}
        className='absolute bottom-10 left-10 h-auto w-[100px] md:bottom-5 md:left-5 md:w-[200px] lg:bottom-10 lg:left-10 lg:w-[294px]'
        data-aos='fade-up'
        data-aos-duration='240'
        data-aos-anchor='#sponsor'
      />
    </div>
  );
}
