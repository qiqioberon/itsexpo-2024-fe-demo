import * as React from 'react';

import Modal from '@/components/Modal';
import NextImage from '@/components/NextImage';

import ClosingModal from './modal/Closing';
import ExhibitionModal from './modal/Exhibition';
import GalaPremierModal from './modal/GalaPremier';
import GrandOpeningModal from './modal/GrandOpening';
import GrandShowModal from './modal/GrandShow';
import PreEvent1Modal from './modal/PreEvent1';
import PreEvent2Modal from './modal/PreEvent2';

export default function Event() {
  return (
    <section
      id='event'
      className='relative flex min-h-[986px] w-full flex-col items-center justify-center md:min-h-[1524px] lg:min-h-[3329px]'
    >
      <div className='relative z-10 mb-64 flex h-fit w-10/12 max-w-[1040px] flex-col items-center justify-center md:mb-48 lg:mb-0'>
        <div className='absolute left-0 top-0 z-20 w-full'>
          <div className='group absolute left-0 top-0 z-30 w-1/5 hover:cursor-pointer md:w-1/4'>
            <Modal
              customContent={PreEvent1Modal()}
              defaultClose={false}
              className='w-full max-w-[330px] rounded-3xl bg-purple-200 p-0 md:max-w-[1140px] lg:rounded-[32px]'
              overlayClassName='overflow-x-hidden'
            >
              <NextImage
                src='/whats-on/event/bunga-1.png'
                width={217}
                height={213}
                alt='bunga'
                className='w-full'
                data-aos='zoom-in'
                data-aos-duration='1000'
              />
            </Modal>
            <NextImage
              src='/whats-on/event/hover/pre-event-1.png'
              width={431}
              height={322}
              alt='pre event 1'
              className='z-40 hidden -translate-x-[40%] -translate-y-[90%] scale-[0.3] group-hover:block md:-translate-x-[30%] md:-translate-y-[125%] md:scale-50 lg:-translate-x-1/4 lg:-translate-y-[150%] lg:scale-75'
            />
          </div>
          <NextImage
            src='/whats-on/event/pre-event-1.png'
            width={494}
            height={255}
            alt='pre event 1'
            className='absolute -bottom-32 left-4 w-1/3 md:-bottom-72 md:w-1/2 lg:-bottom-[400px]'
            data-aos='zoom-in'
            data-aos-duration='1000'
          />
        </div>
        <div className='absolute right-0 top-0 z-20 w-full'>
          <div className='group absolute -right-4 top-0 z-30 w-1/5 hover:cursor-pointer md:-right-16 md:w-1/4 lg:-right-24'>
            <Modal
              customContent={PreEvent2Modal()}
              defaultClose={false}
              className='w-full max-w-[330px] rounded-3xl bg-purple-200 p-0 md:max-w-[1140px] lg:rounded-[32px]'
              overlayClassName='overflow-x-hidden'
            >
              <NextImage
                src='/whats-on/event/bunga-2.png'
                width={273}
                height={268}
                alt='bunga'
                className='w-full'
                data-aos='zoom-in'
                data-aos-duration='1000'
              />
            </Modal>
            <NextImage
              src='/whats-on/event/hover/pre-event-2.png'
              width={431}
              height={322}
              alt='pre event 2'
              className='z-40 hidden -translate-x-[40%] -translate-y-[90%] scale-[0.3] group-hover:block md:-translate-x-[30%] md:-translate-y-[125%] md:scale-50 lg:-translate-x-1/4 lg:-translate-y-[150%] lg:scale-75'
            />
          </div>
          <NextImage
            src='/whats-on/event/pre-event-2.png'
            width={545}
            height={316}
            alt='pre event 2'
            className='absolute -right-4 -top-16 w-1/3 md:-top-48 md:w-1/2 lg:-right-16 lg:-top-64 xl:-right-36 xl:-top-72'
            data-aos='zoom-in'
            data-aos-duration='1000'
          />
        </div>
        <div className='absolute left-0 top-[25%] z-20 w-full'>
          <div className='group absolute -left-4 top-4 z-30 w-1/5 hover:cursor-pointer'>
            <Modal
              customContent={GalaPremierModal()}
              defaultClose={false}
              className='w-full max-w-[330px] rounded-3xl bg-purple-200 p-0 md:max-w-[1140px] lg:rounded-[32px]'
              overlayClassName='overflow-x-hidden'
            >
              <NextImage
                src='/whats-on/event/bunga-3.png'
                width={215}
                height={226}
                alt='bunga'
                className='w-full'
                data-aos='zoom-in'
                data-aos-duration='1000'
              />
            </Modal>
            <NextImage
              src='/whats-on/event/hover/gala-premiere.png'
              width={431}
              height={322}
              alt='galapremiere'
              className='z-40 hidden -translate-x-[40%] -translate-y-[90%] scale-[0.3] group-hover:block md:-translate-x-[30%] md:-translate-y-[125%] md:scale-50 lg:-translate-x-1/4 lg:-translate-y-[150%] lg:scale-75'
            />
          </div>
          <NextImage
            src='/whats-on/event/gala-premiere.png'
            width={748}
            height={312}
            alt='gala premiere'
            className='absolute left-16 top-8 w-2/5 md:left-32 lg:left-48 xl:left-56'
            data-aos='zoom-in'
            data-aos-duration='1000'
          />
        </div>
        <div className='absolute left-[40%] top-[52%] z-20 w-full'>
          <div className='group absolute z-30 w-1/4 hover:cursor-pointer lg:w-1/3'>
            <Modal
              customContent={GrandOpeningModal()}
              defaultClose={false}
              className='w-full max-w-[330px] rounded-3xl bg-purple-200 p-0 md:max-w-[1140px] lg:rounded-[32px]'
              overlayClassName='overflow-x-hidden'
            >
              <NextImage
                src='/whats-on/event/bunga-4.png'
                width={215}
                height={226}
                alt='bunga'
                className='w-full'
                data-aos='zoom-in'
                data-aos-duration='1000'
              />
            </Modal>

            <NextImage
              src='/whats-on/event/hover/grand-opening.png'
              width={431}
              height={322}
              alt='grandopening'
              className='z-40 hidden -translate-x-[40%] -translate-y-[90%] scale-[0.3] group-hover:block md:-translate-x-[30%] md:-translate-y-[125%] md:scale-50 lg:-translate-x-1/4 lg:-translate-y-[150%] lg:scale-75'
            />
          </div>
          <NextImage
            src='/whats-on/event/grand-opening.png'
            width={748}
            height={312}
            alt='grand opening'
            className='absolute -top-16 w-2/5 md:-top-28 lg:-left-20 lg:-top-44 xl:-top-52'
            data-aos='zoom-in'
            data-aos-duration='1000'
          />
        </div>
        <div className='absolute left-[27%] top-[68%] z-20 w-full'>
          <div className='group absolute z-30 w-1/5 hover:cursor-pointer lg:w-1/3'>
            <Modal
              customContent={GrandShowModal()}
              defaultClose={false}
              className='w-full max-w-[330px] rounded-3xl bg-purple-200 p-0 md:max-w-[1140px] lg:rounded-[32px]'
              overlayClassName='overflow-x-hidden'
            >
              <NextImage
                src='/whats-on/event/bunga-5.png'
                width={215}
                height={226}
                alt='bunga'
                className='w-full'
                data-aos='zoom-in'
                data-aos-duration='1000'
              />
            </Modal>

            <NextImage
              src='/whats-on/event/hover/grand-show.png'
              width={431}
              height={322}
              alt='grandshow'
              className='z-40 hidden -translate-x-[40%] -translate-y-[90%] scale-[0.3] group-hover:block md:-translate-x-[30%] md:-translate-y-[125%] md:scale-50 lg:-translate-x-1/4 lg:-translate-y-[150%] lg:scale-75'
            />
          </div>
          <NextImage
            src='/whats-on/event/grand-show.png'
            width={998}
            height={486}
            alt='bunga'
            className='absolute -top-8 left-20 w-2/5 md:-top-20 md:left-32 lg:-top-32 lg:left-48 xl:-top-40 xl:left-56'
            data-aos='zoom-in'
            data-aos-duration='1000'
          />
        </div>
        <div className='absolute bottom-[17%] right-0 z-20 w-full translate-x-[65%]'>
          <div className='group absolute z-30 w-1/5 hover:cursor-pointer lg:w-1/3'>
            <Modal
              customContent={ExhibitionModal()}
              defaultClose={false}
              className='w-full max-w-[330px] rounded-3xl bg-purple-200 p-0 md:max-w-[1140px] lg:rounded-[32px]'
              overlayClassName='overflow-x-hidden'
            >
              <NextImage
                src='/whats-on/event/bunga-6.png'
                width={215}
                height={226}
                alt='bunga'
                className='w-full'
                data-aos='zoom-in'
                data-aos-duration='1000'
              />
            </Modal>
            <NextImage
              src='/whats-on/event/hover/exhibition.png'
              width={431}
              height={322}
              alt='exhibition'
              className='z-40 hidden -translate-x-[40%] -translate-y-[90%] scale-[0.3] group-hover:block md:-translate-x-[30%] md:-translate-y-[125%] md:scale-50 lg:-translate-x-1/4 lg:-translate-y-[150%] lg:scale-75'
            />
          </div>
          <NextImage
            src='/whats-on/event/exhibition.png'
            width={986}
            height={508}
            alt='exhibition'
            className='absolute -left-36 -top-4 w-2/5 md:-left-64 md:-top-8 lg:-left-[352px] lg:-top-12 xl:-left-[420px] xl:-top-16'
            data-aos='zoom-in'
            data-aos-duration='1000'
          />
        </div>
        <div className='absolute left-0 top-[92%] z-20 w-full'>
          <div className='group absolute -left-4 top-4 z-30 w-1/5 hover:cursor-pointer'>
            <Modal
              customContent={ClosingModal()}
              defaultClose={false}
              className='w-full max-w-[330px] rounded-3xl bg-purple-200 p-0 md:max-w-[1140px] lg:rounded-[32px]'
              overlayClassName='overflow-x-hidden'
            >
              <NextImage
                src='/whats-on/event/bunga-7.png'
                width={273}
                height={268}
                alt='bunga'
                className='w-full'
                data-aos='zoom-in'
                data-aos-duration='1000'
              />
            </Modal>
            <NextImage
              src='/whats-on/event/hover/closing.png'
              width={431}
              height={322}
              alt='closing'
              className='z-40 hidden -translate-x-[40%] -translate-y-[90%] scale-[0.3] group-hover:block md:-translate-x-[30%] md:-translate-y-[125%] md:scale-50 lg:-translate-x-1/4 lg:-translate-y-[150%] lg:scale-75'
            />
          </div>
          <NextImage
            src='/whats-on/event/closing.png'
            width={748}
            height={312}
            alt='closing'
            className='absolute -bottom-32 left-4 w-1/3 md:-bottom-72 lg:-bottom-[400px]'
            data-aos='zoom-in'
            data-aos-duration='1000'
          />
        </div>
        <NextImage
          src='/whats-on/event/tali.png'
          width={1040}
          height={2733}
          alt='tali'
          className='relative h-fit w-full'
          imgClassName='mx-auto'
          data-aos='zoom-in'
          data-aos-duration='1000'
        />
      </div>
      <NextImage
        src='/whats-on/event/1-cloud-kiriatas.png'
        width={649}
        height={563}
        alt='cloud'
        className='absolute left-0 top-0 w-[50%]'
        data-aos='fade-right'
        data-aos-duration='1000'
      />
      <NextImage
        src='/whats-on/event/2-butterfly.png'
        width={296}
        height={262}
        alt='butterfly'
        className='absolute left-[3%] top-[15%] w-[30%]'
        data-aos='fade-right'
        data-aos-duration='1000'
      />
      <NextImage
        src='/whats-on/event/3-cloud-bintang.png'
        width={589}
        height={612}
        alt='cloud-star'
        className='absolute right-0 top-[10%] flex w-[40%] justify-end'
        data-aos='fade-left'
        data-aos-duration='1000'
      />
      <NextImage
        src='/whats-on/event/4-cloud-bunga.png'
        width={666}
        height={639}
        alt='cloud-star'
        className='absolute left-0 top-[28%] w-[40%]'
        data-aos='fade-right'
        data-aos-duration='1000'
      />
      <NextImage
        src='/whats-on/event/5-bunga.png'
        width={418}
        height={798}
        alt='flower'
        className='absolute right-0 top-[35%] flex w-[25%] justify-end'
        data-aos='fade-left'
        data-aos-duration='1000'
      />
      <NextImage
        src='/whats-on/event/6-cloud.png'
        width={1168}
        height={557}
        alt='cloud'
        className='absolute right-[10%] top-[48%] w-[70%]'
        data-aos='fade-left'
        data-aos-duration='1000'
      />
      <NextImage
        src='/whats-on/event/7-star.png'
        width={427}
        height={441}
        alt='star'
        className='absolute left-0 top-[65%] w-[30%]'
        data-aos='fade-right'
        data-aos-duration='1000'
      />
      <NextImage
        src='/whats-on/event/8-sticker.png'
        width={285}
        height={296}
        alt='sticker'
        className='absolute bottom-[20%] right-0 flex justify-end max-lg:w-[30%]'
        data-aos='fade-left'
        data-aos-duration='1000'
      />
      <NextImage
        src='/whats-on/event/9-bunga-kiribawah.png'
        width={460}
        height={461}
        alt='flower'
        className='absolute bottom-0 left-0 w-[30%]'
        data-aos='fade-right'
        data-aos-duration='1000'
      />
      <NextImage
        src='/whats-on/event/10-bunga-kananbawah.png'
        width={565}
        height={543}
        alt='flower'
        className='absolute bottom-0 right-0 flex w-[30%] justify-end'
        data-aos='fade-left'
        data-aos-duration='1000'
      />
    </section>
  );
}
