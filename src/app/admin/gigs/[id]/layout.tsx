import { Metadata } from 'next';
import * as React from 'react';

export const metadata: Metadata = {
  title: 'Detail Peserta GIGS',
};

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
