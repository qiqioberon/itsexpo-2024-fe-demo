import { Metadata } from 'next';
import * as React from 'react';

export const metadata: Metadata = {
  title: 'Redirecting...',
};

export default function RedirectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
