import { Metadata } from 'next';
import * as React from 'react';

export const metadata: Metadata = {
  title: 'Coming Soon',
};

export default function ComingSoonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
