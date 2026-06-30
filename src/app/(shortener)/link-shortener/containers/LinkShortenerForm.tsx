import * as React from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';

import { getBaseURL } from '@/app/(shortener)/link-shortener/helper';
import { useCreateNewShortener } from '@/app/(shortener)/link-shortener/hooks/mutation';
import Button from '@/components/buttons/Button';
import Input from '@/components/form/Input';
import Typography from '@/components/Typography';
import { LinkShortenerRequest } from '@/types/entities/link-shortener';

export default function LinkShortenerForm({
  setSlug,
}: {
  setSlug: React.Dispatch<React.SetStateAction<string>>;
}) {
  const methods = useForm<LinkShortenerRequest>({ mode: 'onTouched' });
  const { handleSubmit } = methods;

  const { LinkMutation, isPending } = useCreateNewShortener(setSlug);

  const onSubmit: SubmitHandler<LinkShortenerRequest> = (data) => {
    LinkMutation(data);
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex w-full flex-col gap-4 text-center sm:gap-8'
      >
        <Typography
          as='h2'
          variant='h3'
          weight='bold'
          className='mt-8 text-sm text-blue-600'
        >
          Masukkan linkmu disini
        </Typography>
        <Input id='redirect' placeholder='Masukkan linkmu disini!' />
        <Typography
          as='h2'
          variant='h3'
          weight='bold'
          className='text-sm text-blue-600'
        >
          Customize Link
        </Typography>
        <div className='flex h-fit w-full flex-col items-center gap-4 lg:flex-row'>
          <Input
            id='slug'
            placeholder='Masukkan customize linkmu disini'
            prefix={`${getBaseURL}/links/`}
            prefixClassName='w-2/5'
            className='h-full w-full'
          />

          <Button
            size='small'
            className='rounded-md bg-blue-800 lg:w-1/3'
            type='submit'
            isLoading={isPending}
          >
            <Typography
              variant='b2'
              weight='bold'
              className='py-2 text-xs text-typo-normal-white'
            >
              Shorten Link
            </Typography>
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
