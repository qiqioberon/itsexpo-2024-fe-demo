import { Metadata } from 'next';
import * as React from 'react';

import NotFoundBody from '@/app/(container)/not-found/NotFoundBody';

export const metadata: Metadata = {
  title: 'Page Not Found',
};

export default function NotFound() {
  return <NotFoundBody />;
}
