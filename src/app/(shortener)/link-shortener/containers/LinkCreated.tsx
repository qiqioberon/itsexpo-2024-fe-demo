import { ArrowRight } from 'lucide-react';
import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { getBaseURL } from '@/app/(shortener)/link-shortener/helper';
import Button from '@/components/buttons/Button';
import Input from '@/components/form/Input';
import { showToast } from '@/components/Toast';
import Typography from '@/components/Typography';

export default function LinkCreated({ slug }: { slug: string }) {
  const methods = useForm({
    mode: 'onTouched',
    defaultValues: {
      slug: slug,
    },
  });

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast(
      'Link copied to clipboard!',
      'You can now paste it wherever you need.',
      'SUCCESS',
    );
  };

  return (
    <>
      <Typography
        as='h1'
        variant='h2'
        weight='bold'
        className='text-sm font-bold text-blue-600 sm:text-3xl'
      >
        Link Created!
      </Typography>
      <div className='flex w-full'>
        <FormProvider {...methods}>
          <form className='flex w-full flex-col gap-4 lg:flex-row'>
            <Input
              id='slug'
              prefix={`${getBaseURL}/go/`}
              prefixClassName='w-1/3'
              className='w-full p-2 text-xs text-gray-500 md:p-4 md:text-sm'
              readOnly
            />
            <Button
              size='medium'
              onClick={() => copy(`${getBaseURL}/go/${slug}`)}
              className='rounded-md bg-blue-800 py-2 lg:w-1/4'
            >
              <Typography
                variant='b2'
                weight='bold'
                className='text-xs text-typo-normal-white'
              >
                Copy
              </Typography>
            </Button>
          </form>
        </FormProvider>
      </div>
      <Button
        size='medium'
        variant='info'
        appearance='light'
        className='w-full rounded-md border-2 border-typo-colorful-blue py-1 lg:w-[264px]'
        rightIcon={ArrowRight}
        rightIconClassName='text-md text-typo-colorful-blue'
        onClick={() => window.location.reload()}
      >
        <Typography
          variant='b2'
          weight='bold'
          className='text-xs text-typo-colorful-blue'
        >
          Shorten Another
        </Typography>
      </Button>
    </>
  );
}
