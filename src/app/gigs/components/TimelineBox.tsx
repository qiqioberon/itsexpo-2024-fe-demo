'use client';

import * as React from 'react';

import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function TimelineBox({
  date,
  desc,
  iconSrc,
  index,
}: {
  date: string;
  desc: string;
  iconSrc: string;
  index: number;
}) {
  return (
    <div className='flex flex-row items-center justify-center gap-2 lg:flex-col lg:gap-4'>
      {/* index genap */}
      {index % 2 === 0 && (
        <div className='flex h-5 w-5 items-center justify-start lg:h-10 lg:w-10 lg:items-start lg:justify-center'>
          <NextImage
            src={iconSrc}
            width={25}
            height={45}
            alt='icon'
            className='z-10'
          />
        </div>
      )}
      <div className='flex h-[116px] w-[143px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-blue-500 bg-typo-normal-white px-2 text-center md:h-[142px] md:w-[300px]'>
        <Typography
          font='Helvetica-Bubble'
          variant='h3'
          className='text-sm text-pink-500'
        >
          {date}
        </Typography>
        <Typography
          variant='b3'
          className='text-xs text-blue-500'
          weight='bold'
        >
          {desc}
        </Typography>
      </div>
      {/* index ganjil */}
      {index % 2 === 1 && (
        <div className='flex h-5 w-5 items-center justify-end max-lg:-rotate-[25deg] lg:h-10 lg:w-10 lg:items-end lg:justify-center'>
          <NextImage
            src={iconSrc}
            width={25}
            height={45}
            alt='icon'
            className=''
          />
        </div>
      )}
    </div>
  );
}
