import { Metadata } from 'next';

import Layout from '@/layouts/Layout';

import GIGSAbout from './container/About';
import GIGSHero from './container/Hero';
import GIGSTimeline from './container/Timeline';

export const metadata: Metadata = {
  title: 'GIGS',
  description: 'GIGS',
};

export default function LandingGIGS() {
  return (
    <Layout withNavbar={true} withFooter={true}>
      <div className='overflow-x-hidden'>
        <GIGSHero />
        <GIGSAbout />
        <GIGSTimeline />
      </div>
    </Layout>
  );
}
