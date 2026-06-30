'use client';

import { redirect } from 'next/navigation';
import * as React from 'react';

import { useGetFullUrlQuery } from '@/app/(shortener)/go/[slug]/hooks/query';
import LoadingPage from '@/components/Loading';

export default function RedirectingPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;

  const { urlData, isLoading } = useGetFullUrlQuery({ slug });

  if (!slug || isLoading) {
    return <LoadingPage />;
  }

  if (!urlData) {
    redirect('/not-found');
  }

  redirect(urlData.data.redirect);
}
