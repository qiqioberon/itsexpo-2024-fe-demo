import * as React from 'react';

import Breadcrumb from '@/components/Breadcrumb';

export default function BreadcrumbSandbox() {
  return (
    <main className='flex min-h-screen flex-col gap-8 bg-white p-10'>
      <Breadcrumb crumbs={['/', '/sandbox', '/sandbox/breadcrumb']} />
      <Breadcrumb
        crumbs={[
          '/',
          '/sandbox',
          '/sandbox/breadcrumb',
          '/sandbox/breadcrumb/elipsis',
        ]}
        showElipsis
      />
    </main>
  );
}
