import { Metadata } from 'next';

import Benefit from '@/app/main-event/container/Benefit';
import Description from '@/app/main-event/container/Description';
import Hero from '@/app/main-event/container/Hero';
import OurEvent from '@/app/main-event/container/OurEvent';
import Register from '@/app/main-event/container/Register';
import Layout from '@/layouts/Layout';

export const metadata: Metadata = {
  title: 'Main Event',
};

export default function MainEvent() {
  return (
    <Layout withFooter withNavbar>
      <main className='w-full overflow-hidden'>
        <Hero />
        <Description />
        <OurEvent />
        <Benefit />
        <Register />
      </main>
    </Layout>
  );
}
