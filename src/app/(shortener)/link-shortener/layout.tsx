import { Metadata } from 'next';
import * as React from 'react';

export const metadata: Metadata = {
  title: 'Link Shortener',
};

export default function LinkShortenerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
