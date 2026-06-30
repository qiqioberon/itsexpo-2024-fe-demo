'use client';
import * as React from 'react';

import RegisterForm from '@/app/auth/register/container/RegisterForm';
import withAuth from '@/components/hoc/withAuth';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';
import Layout from '@/layouts/Layout';

export default withAuth(RegisterPage, 'auth');
function RegisterPage() {
  return (
    <Layout withNavbar>
      <main
        style={{
          background: 'linear-gradient(to bottom, #AA9ACA, #E664A5)',
          width: 'auto',
          overflow: 'clip',
          position: 'relative',
        }}
        id='register'
        className='m-0 flex min-h-screen items-center justify-center gap-4 p-2 lg:h-screen lg:flex-row lg:px-8 lg:py-5'
      >
        <style jsx>{`
          @media (min-width: 1024px) {
            #form {
              background: linear-gradient(
                to bottom,
                rgb(170, 154, 202, 0.7),
                rgb(230, 100, 165, 0.7)
              ) !important;
            }
            #register {
              background: #ffffff !important;
            }
          }
        `}</style>

        <div
          className='hidden h-full w-3/5 items-center justify-center overflow-hidden rounded-[40px] lg:flex'
          style={{
            background: 'linear-gradient(to bottom, #AA9ACA, #E664A5)',
          }}
        >
          <NextImage
            src='/register/cloudbackground.png'
            alt='Background'
            width={1440}
            height={1024}
            className='relative z-10 h-full mix-blend-overlay'
            imgClassName='max-w-[300%] h-full '
          />
          <NextImage
            src='/register/title.png'
            alt='Title'
            width={831}
            height={552}
            className='absolute z-20 scale-50 lg:scale-75 xl:scale-100'
          />
        </div>

        <div
          className='relative flex h-full w-full items-center justify-center overflow-hidden rounded-[20px] lg:w-2/5 lg:rounded-[40px]'
          style={{
            background: 'rgba(255,255,255,0.65)',
            border: '4px solid transparent',
          }}
          id='form'
        >
          <div className='relative z-20 flex w-full flex-col items-center justify-evenly gap-10 rounded-[40px] py-20 lg:justify-center'>
            <div className='flex flex-col items-center justify-center gap-2.5'>
              <Typography
                as='h1'
                variant='h3'
                weight='bold'
                className='text-typo-normal-black text-3xl'
              >
                Daftar Akun
              </Typography>
              <Typography
                variant='b2'
                weight='bold'
                className='text-typo-normal-black text-lg'
              >
                Silahkan mengisi data berikut!
              </Typography>
            </div>

            <RegisterForm />

            <NextImage
              src='/register/titleMobile.png'
              alt='Title'
              width={239}
              height={125}
              className='z-10 sm:scale-150 lg:hidden'
            />
          </div>

          <NextImage
            src='/register/rightbackground.png'
            alt='Background'
            width={550}
            height={950}
            className='absolute left-0 top-0 z-10 hidden h-full w-full mix-blend-screen lg:block'
            imgClassName='max-w-[300%] h-full w-full'
          />
        </div>
        <NextImage
          src='/register/cloudbackground.png'
          alt='Background'
          width={1680}
          height={1080}
          className='absolute h-full mix-blend-overlay lg:hidden'
          imgClassName='max-w-[300%] h-full'
        />
      </main>
    </Layout>
  );
}
