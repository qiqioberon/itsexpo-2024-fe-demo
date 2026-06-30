'use client';
import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { useRegisterMutation } from '@/app/auth/register/hooks/mutation';
import Button from '@/components/buttons/Button';
import Input from '@/components/form/Input';
import PrimaryLink from '@/components/links/PrimaryLink';
import Typography from '@/components/Typography';
import { REG_EMAIL, REG_PASS } from '@/constants/regex';
import { RegisterFormRequest } from '@/types/entities/auth/register';

export default function RegisterForm() {
  const methods = useForm<RegisterFormRequest>({
    mode: 'onTouched',
  });

  const { handleSubmit } = methods;

  const { mutateRegister, isPending } = useRegisterMutation();

  const onSubmit = (data: RegisterFormRequest) => {
    mutateRegister({
      ...data,
    });
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex w-[85%] flex-col items-center justify-center gap-4'
      >
        <Input
          label='Nama Lengkap'
          id='username'
          type='text'
          className='flex w-full rounded-lg border-2 border-typo-colorful-pink p-2'
          placeholder='Masukkan Nama Lengkap'
          validation={{
            required: 'Nama Lengkap tidak boleh kosong!',
          }}
        />

        <Input
          id='email'
          label='Email'
          type='email'
          className='flex w-full rounded-lg border-2 border-typo-colorful-pink p-2'
          placeholder='Masukkan Email'
          validation={{
            required: 'Email tidak boleh kosong!',
            pattern: {
              value: REG_EMAIL,
              message: 'Email tidak valid!',
            },
          }}
        />

        <Input
          label='Password'
          id='password'
          type='password'
          className='flex w-full rounded-lg border-2 border-typo-colorful-pink p-2'
          placeholder='Masukkan Password'
          validation={{
            required: 'Password tidak boleh kosong!',
            pattern: {
              value: REG_PASS,
              message: 'Password tidak valid!',
            },
          }}
          helperText='Password terdiri atas minimal 8 karakter, satu huruf besar, satu huruf kecil, satu angka, dan satu karakter spesial.'
          helperTextClassName='text-typo-normal-black'
        />
        <Button
          type='submit'
          variant='danger'
          className='mt-4 w-full rounded-lg border-2 border-typo-colorful-pink bg-pink-500 py-1 text-typo-normal-white'
          isLoading={isPending}
        >
          Daftar
        </Button>
        <div className='flex flex-row items-center gap-2'>
          <Typography
            variant='b4'
            weight='regular'
            className='text-typo-normal-main'
          >
            Sudah punya akun?
          </Typography>
          <PrimaryLink
            className='text-typo-colorful-pink'
            variant='danger'
            size='large'
            href='/auth/login'
          >
            <Typography
              variant='b4'
              weight='semibold'
              className='text-pink-800 hover:text-pink-900'
            >
              Masuk
            </Typography>
          </PrimaryLink>
        </div>
      </form>
    </FormProvider>
  );
}
