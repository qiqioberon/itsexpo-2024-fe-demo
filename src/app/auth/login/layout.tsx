import { Metadata } from 'next';
import * as React from 'react';

export const metadata: Metadata = {
  title: 'Login',
};

export default function RegisterPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
