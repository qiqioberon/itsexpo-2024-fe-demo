import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard Admin GIGS',
};

export default function DashboardAdminGIGSLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
