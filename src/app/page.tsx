'use client';

import Aos from 'aos';
import * as React from 'react';

import ApaItuItex from '@/app/(container)/landing-page/ApaItuItex';
import Hero from '@/app/(container)/landing-page/Hero';
import SejarahItex from '@/app/(container)/landing-page/SejarahItex';
import Sponsors from '@/app/(container)/landing-page/Sponsors';
import WhatsNewItex from '@/app/(container)/landing-page/WhatsNewItex';
import NextImage from '@/components/NextImage';
import Layout from '@/layouts/Layout';

export default function LandingPage() {
  React.useEffect(() => {
    Aos.init();
  }, []);

  return (
    <Layout withFooter withNavbar>
      <main className='flex min-h-screen w-full flex-col overflow-hidden bg-[linear-gradient(187deg,_#EDF6F8_10.74%,_#F7CEE2_40.23%,_#E4DEED_50.34%,_#B3CED3_63.82%,_#86D6E7_78.99%,_#FCF9C1_94.16%)]'>
        <NextImage
          src='/landing/texture.png'
          width={1440}
          height={1024}
          alt='texture'
          className='absolute min-h-screen w-full opacity-40'
          imgClassName='w-full'
          priority
        />
        <Hero />
        <ApaItuItex />
        <SejarahItex />
        <WhatsNewItex />
        <Sponsors />
      </main>
    </Layout>
  );
}
