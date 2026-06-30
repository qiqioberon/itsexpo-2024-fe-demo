'use client';

import { X } from 'lucide-react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';

import Button from '@/components/buttons/Button';
import Checkbox from '@/components/form/Checkbox';
import DropzoneInput from '@/components/form/DropzoneInput';
import Input from '@/components/form/Input';
import Typography from '@/components/Typography';
import { File } from '@/types/dropzone';

type FormSandboxType = {
  dropzoneImage: File[];
  dropzonePdf: File[];
};

export default function FormSandbox() {
  const methods = useForm<FormSandboxType>({
    mode: 'onTouched',
  });

  const { handleSubmit } = methods;

  const onSubmit: SubmitHandler<FormSandboxType> = (data) => {
    // eslint-disable-next-line no-console
    console.log(data, null, 2);
  };

  return (
    <main className='flex min-h-screen items-center justify-center bg-slate-200'>
      <div className='flex flex-col'>
        <Typography
          as='h1'
          variant='h3'
          font='Helvetica'
          weight='bold'
          className='mb-4 text-gray-900'
        >
          Form Sandbox
        </Typography>
        <FormProvider {...methods}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className='flex w-[600px] flex-col gap-4'
          >
            <Input
              id='Test'
              label='With Title'
              placeholder='Ini placeholder'
              validation={{
                required: 'This field is required',
              }}
            />
            <Input
              id='Test'
              label='With Title and Helper'
              placeholder='Ini placeholder'
              helperText='Helper text'
              validation={{
                required: 'This field is required',
              }}
            />
            <Input
              id='Test'
              label='With Title and Helper'
              placeholder='Ini placeholder'
              helperText='Helper text'
              validation={{
                required: 'This field is required',
              }}
            />
            <Input
              id='Test'
              label='With Title, Helper, and Icon'
              placeholder='Ini placeholder'
              validation={{
                required: 'This field is required',
              }}
              leftIcon={X}
            />
            <Input
              id='Test'
              label='With Title, Helper, and Icon'
              placeholder='Ini placeholder'
              validation={{
                required: 'This field is required',
              }}
              rightIcon={X}
            />
            {/* Checkbox */}
            <div>
              <Typography className='font-semibold' variant='l2'>
                Checkbox
              </Typography>
              <div className='mt-2 flex gap-10'>
                <div className='flex flex-col gap-2'>
                  <Checkbox name='check' value='default' label='Default' />
                  <Checkbox
                    name='check'
                    value='default-disabled'
                    label='Default Disabled'
                    disabled
                  />
                  <Checkbox
                    name='check'
                    label='Red'
                    variant='red'
                    helperText='Helper text'
                  />
                </div>
                <div className='flex flex-col gap-2'>
                  <Checkbox
                    name='check'
                    value='green'
                    label='Green'
                    variant='green'
                  />
                  <Checkbox
                    name='check'
                    value='blue'
                    label='Blue'
                    variant='blue'
                  />
                  <Checkbox
                    name='check'
                    value='yellow'
                    label='Yellow'
                    variant='yellow'
                  />
                </div>
              </div>
            </div>
            <DropzoneInput
              id='dropzoneImage'
              label='Dropzone Image'
              validation={{
                required: 'This field is required',
              }}
              helperText='File type: .jpg, .jpeg, .png maximum 2MB'
            />
            <Button type='submit' variant='info'>
              Submit
            </Button>
          </form>
        </FormProvider>
      </div>
    </main>
  );
}
