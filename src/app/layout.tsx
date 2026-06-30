import '@/styles/globals.css';
import '@/styles/fonts.css';
import 'aos/dist/aos.css';

import type { Metadata } from 'next';

import Providers from '@/app/providers';

const siteUrl =
  process.env.SITE_URL || 'https://itsexpo-2024-fe-demo.vercel.app/';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ITS EXPO 2024',
    template: '%s | ITS EXPO 2024',
  },
  description:
    'ITS EXPO adalah sebuah acara tahunan yang diselenggarakan oleh Keluarga Mahasiswa Institut Teknologi Sepuluh Nopember (KM ITS) dengan menggabungkan tiga unsur yakni Seni, Ilmu, dan Budaya yang bertujuan untuk mengeksibisikan dan mempromosikan ITS baik bagi pihak eksternal maupun internal.',
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
