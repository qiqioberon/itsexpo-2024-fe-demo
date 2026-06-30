import * as React from 'react';

import NextImage from '@/components/NextImage';
import Layout from '@/layouts/Layout';

export default function GIGSSucceed() {
  return (
    <Layout withNavbar>
      <div className='relative h-screen w-full overflow-hidden bg-gradient-to-br from-[#F0F0F0] to-[#8E74AF]'>
        <NextImage
          src='/gigs/succeed/rightstar.png'
          alt='Star'
          width={1440}
          height={1024}
          className='absolute bottom-0 right-0 z-0 w-[58%] max-sm:hidden'
        />
        <NextImage
          src='/gigs/succeed/rightstarmobile.png'
          alt='Star'
          width={1440}
          height={844}
          className='absolute bottom-0 right-0 z-0 w-[80%] sm:hidden'
        />
        <NextImage
          src='/gigs/succeed/leftstar.png'
          alt='Star'
          width={1440}
          height={1024}
          className='absolute left-0 top-0 z-30 w-[45%] max-sm:hidden'
        />
        <NextImage
          src='/gigs/succeed/leftstarmobile.png'
          alt='Star'
          width={1440}
          height={1024}
          className='absolute left-0 top-[26%] z-30 w-[38%] sm:hidden'
        />
        <NextImage
          src='/gigs/succeed/message.png'
          alt='Message'
          width={1440}
          height={1024}
          className='absolute left-1/2 top-1/2 z-20 w-[50%] -translate-x-1/2 -translate-y-1/2 max-md:w-[75%] max-sm:w-[90%]'
        />
        <NextImage
          src='/gigs/succeed/whiteflower.png'
          alt='flower'
          width={1440}
          height={1024}
          className='absolute bottom-0 left-0 z-0 w-[23%] max-sm:w-[43%]'
        />
        <NextImage
          src='/gigs/succeed/leaf.png'
          alt='Star'
          width={1440}
          height={1024}
          className='absolute right-0 top-0 z-10 w-[58%] max-sm:hidden'
        />
        <NextImage
          src='/gigs/succeed/leafmobile.png'
          alt='Star'
          width={1440}
          height={1024}
          className='absolute left-0 top-0 z-10 w-full sm:hidden'
        />
        <NextImage
          src='/gigs/succeed/texture.png'
          alt='Star'
          width={1440}
          height={1024}
          className='absolute z-50 h-full w-full max-sm:hidden'
          imgClassName='w-full h-full'
          priority
        />
        <NextImage
          src='/gigs/succeed/texturemobile.png'
          alt='Star'
          width={390}
          height={844}
          className='absolute z-50 h-full w-full sm:hidden'
          imgClassName='w-full h-full'
          priority
        />
      </div>
    </Layout>
  );
}
