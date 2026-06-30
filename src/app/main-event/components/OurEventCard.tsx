import * as React from 'react';

import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';
import { cn } from '@/lib/utils';

import { SliderDataType } from '../container/OurEvent';

export default function OurEventCard({
  data,
  className,
}: {
  data: SliderDataType;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative top-64 sm:top-[360px] md:top-64 xl:top-80',
        'flex flex-col items-center justify-between gap-4',
        'space-y-1 text-center',
        className,
      )}
    >
      <Typography
        font='Helvetica-Bubble'
        variant='h2'
        className='max-w-[340px] text-center text-[40px] text-blue-500 max-md:max-w-[230px] max-md:text-[24px]'
      >
        {data.title.map((line, index) => (
          <span key={index}>
            {line}
            {index < data.title.length - 1 && <br />}
          </span>
        ))}
      </Typography>

      <div
        className={cn(
          'relative h-[276px] min-w-0 flex-none overflow-hidden max-md:max-w-fit md:h-[375px] md:w-full',
          '[perspective-1000] group rounded-xl border-[3px] border-typo-normal-main transition-transform duration-300 max-md:border-[1.6px]',
        )}
      >
        <div className='relative h-[276px] w-full transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] md:h-[375px]'>
          <div className='[backface-visibility:hidden] md:h-full'>
            <NextImage
              src={data.imgPath}
              alt='Our Event'
              width={1000}
              height={1000}
              className='h-full w-full flex-none max-md:hidden'
              imgClassName='h-full w-full'
            />
            <NextImage
              src={data.mimgPath}
              alt='Our Event'
              width={500}
              height={500}
              className='h-full w-full flex-none object-cover md:hidden'
              imgClassName='h-full w-full object-cover h-[276px]'
            />
          </div>
          <div className='absolute top-0 h-full bg-blue-50 [backface-visibility:hidden] [transform:rotateY(180deg)]'>
            <div className='h-full w-full flex-none overflow-y-auto p-4'>
              <div className='w-full text-center'>
                <Typography
                  variant='b4'
                  weight='bold'
                  className='text-typo-normal-main'
                >
                  {data.content.title}
                </Typography>
                {data.content.subtitle && (
                  <Typography
                    variant='b4'
                    weight='bold'
                    className='text-typo-colorful-blue'
                  >
                    {data.content.subtitle}
                  </Typography>
                )}
              </div>
              <Typography
                variant='t3'
                weight='regular'
                className='mt-2 text-justify text-typo-normal-main'
              >
                {data.content.description}
              </Typography>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
