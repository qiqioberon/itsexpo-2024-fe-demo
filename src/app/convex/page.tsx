import { Metadata } from 'next';

import Description from '@/app/convex/container/Description';
import Events from '@/app/convex/container/Events';
import HeroConvex from '@/app/convex/container/Hero';
import RegisterNow from '@/app/convex/container/RegisterNow';
import Layout from '@/layouts/Layout';

export const metadata: Metadata = {
  title: 'Convex',
};

export default function Convex() {
  return (
    <Layout withFooter withNavbar>
      <HeroConvex />
      <Description />
      <Events />
      <RegisterNow />
    </Layout>
  );
}
