import { Metadata } from 'next';

import Layout from '@/layouts/Layout';

export const metadata: Metadata = {
  title: "What's on ITS EXPO 2024",
};

export default function LandingWhatsOn({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Layout withFooter withNavbar>
      {children}
    </Layout>
  );
}
