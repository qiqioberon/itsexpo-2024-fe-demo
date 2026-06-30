'use client';

import AOS from 'aos';
import { ArrowDown } from 'lucide-react';
import React from 'react';

import IconButton from '@/components/buttons/IconButton';

export default function ScrollButton() {
  React.useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  const handleScroll = () => {
    const element = document.getElementById('description');
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY,
        behavior: 'smooth',
      });
    }
  };
  return (
    <IconButton
      variant='blue'
      size='large'
      Icon={ArrowDown}
      onClick={handleScroll}
      className='absolute bottom-[15%] z-40 max-sm:bottom-[30%]'
      data-aos='zoom-in'
      data-aos-duration='1000'
    />
  );
}
