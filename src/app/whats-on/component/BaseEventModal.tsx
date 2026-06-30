import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import * as React from 'react';

import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';
import { ModalHeader, ModalTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

enum EventType {
  'pre-event-1',
  'pre-event-2',
  'gala-premiere',
  'grand-opening',
  'grand-show',
  'exhibition',
  'closing',
}

export default function BaseEventModal({
  children,
  event,
}: {
  children: React.ReactNode;
  event: keyof typeof EventType;
}) {
  return (
    <>
      <ModalHeader className='absolute top-0 z-20 w-full'>
        <ModalTitle>
          <div className='absolute left-0 top-0'>
            <NextImage
              src={`/whats-on/event/modal/${eventData[event].cloud}.png`}
              width={485}
              height={296}
              alt={eventData[event].cloud}
              className='absolute w-[490px] -translate-x-[34%] -translate-y-[40%] max-md:w-[140px]'
            />
            <Typography
              variant='h1'
              font='Helvetica-Bubble'
              weight='medium'
              className={cn(
                'absolute -left-[7px] -top-[8px] z-10 -rotate-[18deg] text-center text-xs md:-left-[45px] md:-top-[25px]',
                eventData[event].textColor,
              )}
            >
              {eventData[event].title}
            </Typography>
          </div>
          <div className='absolute -right-[1rem] -top-[1rem]'>
            <NextImage
              src={`/whats-on/event/modal/${eventData[event].flower}.png`}
              width={188}
              height={186}
              alt={eventData[event].flower}
              className='absolute w-[188px] -translate-x-[32%] -translate-y-[36%] max-md:w-[150px] md:-translate-x-[34%] md:-translate-y-[40%]'
            />
            <DialogPrimitive.Close className='relative z-10 inline-flex items-center justify-center rounded-full bg-blue-500 p-3 font-medium text-typo-normal-white shadow-sm transition-colors duration-75 focus:outline-none focus-visible:ring'>
              <X className='text-2xl' />
            </DialogPrimitive.Close>
          </div>
        </ModalTitle>
      </ModalHeader>
      <section className='relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl lg:rounded-[32px]'>
        <NextImage
          src='/whats-on/event/modal/BigPlastic.png'
          width={1140}
          height={710}
          alt='big plastic'
          className='absolute left-0 top-0 h-full w-full'
          imgClassName='h-[inherit]'
        />
        <NextImage
          src='/whats-on/event/modal/RedStripFlower.png'
          width={317}
          height={331}
          alt='red strip flower'
          className='absolute left-0 top-0 max-md:max-w-[150px]'
        />
        <NextImage
          src='/whats-on/event/modal/PinkFlower.png'
          width={228}
          height={198}
          alt='pink flower'
          className='absolute bottom-0 left-0 z-20 max-xl:max-w-[180px] max-md:max-w-[130px]'
        />
        <NextImage
          src='/whats-on/event/modal/BlueStripFlower.png'
          width={278}
          height={272}
          alt='blue strip flower'
          className='absolute bottom-0 right-0 max-md:max-w-[150px]'
        />
        <NextImage
          src='/whats-on/event/modal/GreenFlower.png'
          width={257}
          height={184}
          alt='green flower'
          className='absolute right-0 top-0 max-md:max-w-[150px]'
        />
        <section className='relative z-10 mb-20 mt-24 md:mb-40 md:mt-56 lg:mb-20 lg:mt-36'>
          {children}
        </section>
      </section>
    </>
  );
}

type EventData = Record<
  keyof typeof EventType,
  {
    title: React.ReactNode;
    textColor: string;
    cloud: string;
    flower: string;
  }
>;

const eventData: EventData = {
  'pre-event-1': {
    title: 'Pre Event 1',
    textColor: 'text-pink-500',
    cloud: 'YellowCloud',
    flower: 'PinkCloseFlower',
  },
  'pre-event-2': {
    title: 'Pre Event 2',
    textColor: 'text-pink-600',
    cloud: 'LightBlueCloud',
    flower: 'GreenCloseFlower',
  },
  'gala-premiere': {
    title: (
      <>
        Gala <br /> Premiere
      </>
    ),
    textColor: 'text-pink-50',
    cloud: 'PurpleCloud',
    flower: 'WhiteFlower',
  },
  'grand-opening': {
    title: (
      <>
        Grand <br /> Opening
      </>
    ),
    textColor: 'text-yellow-300',
    cloud: 'BlueCloud',
    flower: 'WhiteFlower',
  },
  'grand-show': {
    title: (
      <>
        Grand <br /> Show
      </>
    ),
    textColor: 'text-light-blue-300',
    cloud: 'PinkCloud',
    flower: 'LightPinkFlower',
  },
  exhibition: {
    title: 'Exhibition',
    textColor: 'text-green-500',
    cloud: 'GreenCloud',
    flower: 'WhiteFlower',
  },
  closing: {
    title: 'Closing',
    textColor: 'text-pink-500',
    cloud: 'YellowCloud',
    flower: 'LightBlueFlower',
  },
};
