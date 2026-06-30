import ButtonLink from '@/components/links/ButtonLink';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function RegisterNow() {
  return (
    <section
      id='register'
      className='relative flex h-screen items-center justify-center overflow-hidden bg-gradient-to-bl from-[#EDF3CE] to-[#ACDFC1] max-md:from-[#86D9EA] max-md:to-[#ACDFC1] md:min-h-[1024px]'
    >
      <div
        className='z-40 flex w-[56%] flex-col items-center gap-[17px] max-md:w-full max-md:px-[28px]'
        id='regist'
      >
        <NextImage
          src='/convex/register/registernow.png'
          alt='registernow'
          width={1440}
          height={1024}
          className='h-full w-full'
          data-aos='zoom-in'
          data-aos-duration='1500'
          data-aos-anchor='#regist'
        />
        <Typography
          variant='b1'
          weight='bold'
          className='z-50 px-2 text-center text-pink-800 max-md:text-[20px] max-md:leading-[26px] md:px-10'
          data-aos='zoom-in'
          data-aos-duration='1500'
          data-aos-anchor='#regist'
        >
          Nikmati pengalaman live painting yang memukau dan pelajari teknik -
          teknik unik dalam workshop ekslusif kami. Daftarkan diri anda sekarang
          dan jadilah bagian dari komunitas seni yang dinamis dan penuh
          semangat!
        </Typography>
        <div
          className='max-md:min-w-1/2 flex gap-4 max-md:flex-col max-md:gap-1'
          data-aos='zoom-in'
          data-aos-duration='1500'
          data-aos-anchor='#regist'
        >
          <ButtonLink
            variant='warning'
            size='large'
            className='rounded-2xl bg-typo-colorful-pink text-white transition duration-300 hover:bg-white hover:text-typo-colorful-pink max-md:w-full lg:min-w-[172px]'
            href='https://its.id/m/RegistrasiCONVEXITEX2024'
          >
            Register Now
          </ButtonLink>
          <ButtonLink
            appearance='outlined'
            size='large'
            className='x rounded-2xl border-typo-colorful-pink bg-white text-typo-colorful-pink transition duration-300 hover:bg-typo-colorful-pink hover:text-white max-md:w-full lg:min-w-[172px]'
            href='https://its.id/m/GBCONVEX'
          >
            Guidebook
          </ButtonLink>
        </div>
        <div
          className='relative -ml-8 -mt-4 flex items-center justify-center max-[350px]:-mt-12'
          data-aos='fade-up'
          data-aos-delay='200'
          data-aos-duration='1500'
          data-aos-anchor='#regist'
        >
          <NextImage
            src='/convex/register/contactperson.png'
            alt='contactperson'
            width={1440}
            height={1024}
            className='w-[354px] max-md:w-[260px]'
          />
          <NextImage
            src='/convex/register/sticker.png'
            alt='sticker'
            width={146}
            height={45}
            className='absolute z-40 -mt-6 ml-16 w-[146px] max-md:w-[120px]'
          />
          <Typography
            variant='t2'
            weight='bold'
            className='absolute left-1/2 top-1/2 z-30 ml-8 w-full -translate-x-1/2 rotate-[3.86deg] text-center text-[20px] leading-[20px] text-pink-500 max-md:ml-6 max-md:mt-2 max-md:text-[15px] max-md:leading-[15px]'
          >
            Contact Person:
            <br />
            081276961125 (Omam)
            <br />
            082179120661 (Clara)
          </Typography>
        </div>
      </div>
      <NextImage
        src='/convex/register/texture.png'
        width={1440}
        height={1024}
        alt='texture'
        className='absolute top-0 z-30 h-full w-full max-md:hidden'
        imgClassName='w-full h-full'
        priority
      />
      <NextImage
        src='/convex/register/mobiletexture.png'
        width={1440}
        height={1024}
        alt='mobiletexture'
        className='absolute top-0 z-30 h-full w-full md:hidden'
        imgClassName='w-full h-full'
        priority
      />
      <NextImage
        src='/convex/register/topleft.png'
        alt='topleft'
        width={1440}
        height={1024}
        className='absolute left-0 top-0 z-10 h-full w-full'
        imgClassName='w-full'
      />
      <NextImage
        src='/convex/register/bottomcloud.png'
        alt='bottomcloud'
        width={1440}
        height={1024}
        className='absolute bottom-0 z-10 w-full'
        imgClassName='w-full'
        data-aos='fade-up'
        data-aos-duration='1000'
        data-aos-delay='200'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/convex/register/topright.png'
        alt='topright'
        width={1440}
        height={1024}
        className='absolute right-0 top-0 z-10 w-[46%]'
        data-aos='fade-left'
        data-aos-delay='300'
        data-aos-duration='1000'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/convex/register/leftbottomflower.png'
        alt='leftbottomflower'
        width={1440}
        height={1024}
        className='absolute bottom-0 left-0 w-1/4 max-md:max-w-[250px] max-sm:w-[40%]'
        data-aos='fade-up'
        data-aos-duration='1000'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/convex/register/rightbotflower.png'
        alt='rightbotflower'
        width={1440}
        height={1024}
        className='absolute bottom-0 right-0 w-[30%] max-md:max-w-[300px] max-sm:w-1/2'
        data-aos='fade-up'
        data-aos-duration='1000'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/convex/register/righttopflower.png'
        alt='righttopflower'
        width={1440}
        height={1024}
        className='absolute right-0 top-[50px] w-[22%]'
        data-aos='fade-left'
        data-aos-duration='1000'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/convex/register/leftmidflower.png'
        alt='leftmidflower'
        width={123}
        height={123}
        className='absolute top-1/2 -mt-12 w-full -translate-y-1/2 max-md:-left-6 max-md:max-w-[85px]'
        data-aos='fade-right'
        data-aos-duration='1000'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/convex/register/leftmidcloud.png'
        alt='leftmidcloud'
        width={1440}
        height={1024}
        className='absolute left-0 -mt-16 w-[20%] max-md:top-1/2 max-md:-translate-y-1/2'
        data-aos='fade-right'
        data-aos-delay='300'
        data-aos-duration='1000'
        data-aos-anchor='#register'
      />
      <NextImage
        src='/convex/register/midcloudmobile.png'
        alt='midcloudmobile'
        width={222}
        height={103}
        data-aos='fade-left'
        data-aos-duration='1000'
        data-aos-anchor='#register'
        className='max-w-1/4 absolute left-0 top-1/2 md:hidden'
      />
    </section>
  );
}
