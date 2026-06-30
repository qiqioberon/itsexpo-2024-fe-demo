import { Metadata } from 'next';
import * as React from 'react';

export const metadata: Metadata = {
  title: 'Register',
};

export default function RegisterPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
