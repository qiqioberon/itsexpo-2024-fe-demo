import { Metadata } from 'next';

import Description from '@/app/gala-premiere/container/Description';
import Donate from '@/app/gala-premiere/container/Donate';
import Gallery from '@/app/gala-premiere/container/Gallery';
import GalaPremierHero from '@/app/gala-premiere/container/Hero';
import OurGuest from '@/app/gala-premiere/container/OurGuest';
import NextImage from '@/components/NextImage';
import Layout from '@/layouts/Layout';

export const metadata: Metadata = {
  title: 'Gala Premiere',
};

export default function GalaPremierPage() {
  return (
    <Layout withFooter withNavbar>
      <GalaPremierHero />
      <Description />
      <div className='relative overflow-hidden'>
        <Gallery />
        <OurGuest />
        <NextImage
          src='/gala-premier/cloud6.png'
          alt='cloud'
          width={870}
          height={540}
          className='absolute -right-[20%] bottom-[40%] z-0'
        />
      </div>
      <Donate />
    </Layout>
  );
}
