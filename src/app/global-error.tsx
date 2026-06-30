'use client';

import { Metadata } from 'next';
import React from 'react';

import InternalError from './(container)/global-error/InternalServerError';

export const metadata: Metadata = {
  title: 'Internal Server Error',
};

export default function GlobalError() {
  return <InternalError />;
}
