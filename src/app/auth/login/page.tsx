'use client';

import * as React from 'react';

import LoginForm from '@/app/auth/login/container/LoginForm';
import withAuth from '@/components/hoc/withAuth';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';
import Layout from '@/layouts/Layout';

export default withAuth(LoginPage, 'auth');
function LoginPage() {
  return (
    <Layout withNavbar>
      <main
        style={{
          background: 'linear-gradient(to bottom, #AA9ACA, #B3CED3)',
          width: 'auto',
          overflow: 'clip',
          position: 'relative',
        }}
        id='login'
        className='m-0 flex min-h-screen items-center justify-center gap-4 p-2 lg:h-screen lg:flex-row lg:px-8 lg:py-5'
      >
        <style jsx>{`
          @media (min-width: 1024px) {
            #form {
              background: linear-gradient(
                to bottom,
                #aa9aca,
                #b3ced3
              ) !important;
            }
            #login {
              background: #ffffff !important;
            }
          }
        `}</style>

        <div
          className='hidden h-full w-3/5 items-center justify-center overflow-hidden rounded-[40px] lg:flex'
          style={{
            background: 'linear-gradient(to bottom, #AA9ACA, #B3CED3)',
          }}
        >
          <NextImage
            src='/login/cloudbackground.png'
            alt='Background'
            width={1440}
            height={1024}
            className='relative z-10 h-full mix-blend-overlay'
            imgClassName='max-w-[300%] h-full'
          />
          <NextImage
            src='/login/title.png'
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
          <div className='relative z-20 flex h-full w-full flex-col items-center justify-evenly gap-10 rounded-[40px] px-8 py-20 lg:justify-center'>
            <div className='flex flex-col items-center justify-center gap-2.5'>
              <Typography
                as='h1'
                variant='h3'
                weight='bold'
                className='text-typo-normal-black text-3xl'
              >
                Masuk
              </Typography>
              <Typography
                variant='b2'
                weight='regular'
                className='text-typo-normal-black text-center text-lg'
              >
                Silahkan masukkan email dan password akun Anda
              </Typography>
            </div>

            <LoginForm />

            <NextImage
              src='/login/titleMobile.png'
              alt='Title'
              width={239}
              height={125}
              className='z-10 sm:scale-150 lg:hidden'
            />
          </div>

          <NextImage
            src='/login/rightbackground.png'
            alt='Background'
            width={1680}
            height={1080}
            className='absolute left-0 top-0 z-10 hidden h-full w-full mix-blend-screen lg:block'
            imgClassName='max-w-[300%] w-full h-full'
          />
        </div>
        <NextImage
          src='/login/cloudbackground.png'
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
