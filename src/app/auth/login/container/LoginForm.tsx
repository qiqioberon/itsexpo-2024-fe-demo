'use client';
import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { useLoginMutation } from '@/app/auth/login/hooks/mutation';
import Button from '@/components/buttons/Button';
import Input from '@/components/form/Input';
import PrimaryLink from '@/components/links/PrimaryLink';
import Typography from '@/components/Typography';
import { LoginFormRequest } from '@/types/entities/auth/login';

export default function LoginForm() {
  const methods = useForm<LoginFormRequest>({
    mode: 'onTouched',
  });

  const { handleSubmit } = methods;

  const { handleLogin, isPending } = useLoginMutation();

  const onSubmit = (data: LoginFormRequest) => {
    handleLogin({
      ...data,
    });
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='mx-auto flex w-full flex-col items-center justify-center gap-5 md:w-[85%]'
      >
        <Input
          id='email'
          label='Email'
          className='w-full rounded-lg border-2 border-blue-400 p-2 placeholder:font-normal'
          placeholder='Masukkan Email'
          validation={{
            required: 'Email tidak boleh kosong!',
          }}
        />

        <Input
          label='Password'
          id='password'
          type='password'
          className='w-full rounded-lg border-2 border-blue-400 p-2 placeholder:font-normal'
          placeholder='Masukkan Password'
          validation={{
            required: 'Password tidak boleh kosong!',
          }}
        />
        {/* <PrimaryLink
          className='w-full text-typo-colorful-blue'
          variant='info'
          size='large'
          href='/auth/register'
        >
          <Typography
            variant='b2'
            weight='bold'
            className='text-end text-[12px] text-blue-400'
          >
            Lupa Password?
          </Typography>
        </PrimaryLink> */}
        <Button
          type='submit'
          variant='info'
          className='mt-4 w-full rounded-lg bg-blue-400 py-2 text-typo-normal-white hover:bg-blue-500'
          isLoading={isPending}
        >
          Masuk
        </Button>
        <div className='flex flex-row items-center gap-2'>
          <Typography
            variant='b4'
            weight='regular'
            className='text-typo-normal-main'
          >
            Belum punya akun?
          </Typography>
          <PrimaryLink
            className='text-typo-colorful-blue'
            variant='info'
            size='large'
            href='/auth/register'
          >
            <Typography
              variant='b4'
              weight='semibold'
              className='text-blue-400 hover:text-blue-600'
            >
              Daftar
            </Typography>
          </PrimaryLink>
        </div>
      </form>
    </FormProvider>
  );
}
