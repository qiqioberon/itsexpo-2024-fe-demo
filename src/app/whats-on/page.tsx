'use client';

import Aos from 'aos';
import React from 'react';

import Event from './container/Event';
import Hero from './container/Hero';

export default function WhatsOn() {
  React.useEffect(() => {
    Aos.init();
  }, []);

  return (
    <div className='flex min-h-screen w-full flex-col overflow-hidden bg-[linear-gradient(178deg,_#F0F4CE_-1.67%,_#E981B5_23.2%,_#C5B7D8_39.63%,_#E4F2F4_66.01%,_#C1C4E0_88.71%)]'>
      <Hero />
      <Event />
    </div>
  );
}
