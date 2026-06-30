'use client';

import { useMutation } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, ThumbsUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import * as React from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';

import Button from '@/components/buttons/Button';
import withAuth from '@/components/hoc/withAuth';
import NextImage from '@/components/NextImage';
import { showToast } from '@/components/Toast';
import Typography from '@/components/Typography';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import Layout from '@/layouts/Layout';
import api from '@/lib/api';
import { cn } from '@/lib/utils';
import useAuthStore from '@/store/useAuthStore';
import { ApiError } from '@/types/api';

import Anggota from './components/AnggotaForm';
import FotoBand from './components/FotoBandForm';
import Kontak from './components/KontakForm';
import NamaBand from './components/NamaBandForm';
import Review from './components/ReviewForm';
import StyledText from './components/StyledText';

type RegisterGIGSForm = {
  band_name: string;
  band_picture: string;
  contact_name: string;
  contact_phone: string;
  email: string;
  fullname: string;
  nrp: string;
  departemen: string;
  position: string;
  ktm: string;
  items?: {
    fullname: string;
    nrp: string;
    departemen: string;
    position: string;
    ktm: string;
  }[];
};

type ApiResponse = {
  data: {
    success: boolean;
    message: string;
  };
};

export default withAuth(RegisterGIGS, ['user']);
function RegisterGIGS() {
  const user = useAuthStore().user;
  const router = useRouter();
  const [currentStep, setCurrentStep] = React.useState(1);

  const methods = useForm<RegisterGIGSForm>({
    mode: 'onTouched',
  });

  const {
    formState: { isValid },
    trigger,
    handleSubmit,
    getValues,
  } = methods;

  const { mutate, isPending } = useMutation<ApiResponse, ApiError, FormData>({
    mutationFn: async (data) => {
      return await api.post('/gigs', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    },
    onSuccess: () => {
      showToast(
        'Registration Complete!',
        'Your band has been successfully registered. Good luck!',
        'SUCCESS',
      );
      router.push('/gigs/register/success');
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      showToast(
        'An error occurred!',
        error.response?.data.error ??
          'There was an issue registering your band. Please try again later.',
        'ERROR',
      );
    },
  });

  const onSubmit: SubmitHandler<RegisterGIGSForm> = (data) => {
    if (!isValid) {
      return trigger();
    }

    const fd = new FormData();
    const formData = getValues();
    const items = formData.items || [];

    // @ts-expect-error testing
    items.forEach((item: { id: string }) => {
      // @ts-expect-error testing
      fd.append('fullname', formData[`fullname_${item.id}`]),
        // @ts-expect-error testing
        fd.append('nrp', formData[`nrp_${item.id}`]),
        // @ts-expect-error testing
        fd.append('departemen', formData[`departemen_${item.id}`]),
        // @ts-expect-error testing
        fd.append('position', formData[`position_${item.id}`]),
        // @ts-expect-error testing
        fd.append('ktm', formData[`ktm_${item.id}`][0]);
    });

    fd.append('band_name', data.band_name);
    fd.append('band_picture', data.band_picture[0]);
    fd.append('contact_name', data.contact_name);
    fd.append('contact_phone', data.contact_phone);
    fd.append('email', data.email);

    mutate(fd);
  };

  const nextStep = async () => {
    if (!isValid) {
      return trigger();
    }
    setCurrentStep((step) => step + 1);
  };

  React.useEffect(() => {
    if (user && !user.events.gigs) {
      router.replace('/not-found');
    }
  }, [router, user]);

  return (
    <Layout withNavbar withFooter={false}>
      <section className='flex h-full min-h-screen w-full items-center justify-center bg-[url(/images/gigs/register/bgmobile.png)] bg-cover bg-center bg-no-repeat p-8 md:bg-[url(/images/gigs/register/bg.png)]'>
        <div className='flex w-full gap-8'>
          <div
            className={cn(
              'h-full w-[480px] rounded-[40px] p-1 max-md:hidden',
              'bg-gradient-to-b from-[#B2CCD2] to-[#AA9BCA]',
            )}
          >
            <div className='h-full w-full overflow-hidden rounded-[36px] bg-[url(/images/gigs/register/bgleft.png)] bg-cover bg-top bg-no-repeat p-[30px]'>
              <Accordion
                defaultValue='open'
                type='single'
                collapsible
                className='space-y-5 rounded-lg'
              >
                <AccordionItem
                  value={currentStep < 3 ? 'open' : 'Band'}
                  className='bg-white'
                >
                  <AccordionTrigger>Band</AccordionTrigger>
                  <AccordionContent className='flex flex-col gap-[18px]'>
                    <StyledText
                      value='Nama Band'
                      onClick={() => setCurrentStep(1)}
                    />
                    <StyledText
                      value='Kontak'
                      onClick={() => {
                        setCurrentStep(2);
                      }}
                      disabled={currentStep < 2}
                    />
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem
                  value={
                    currentStep < 5 && currentStep > 2 ? 'open' : 'Anggota'
                  }
                  className='bg-white'
                >
                  <AccordionTrigger>Anggota</AccordionTrigger>
                  <AccordionContent className='flex flex-col gap-[18px]'>
                    <StyledText
                      value='Anggota'
                      onClick={() => setCurrentStep(3)}
                      disabled={currentStep < 3}
                    />
                    <StyledText
                      value='Foto Band'
                      onClick={() => setCurrentStep(4)}
                      disabled={currentStep < 4}
                    />
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem
                  value={currentStep >= 5 ? 'open' : 'Review'}
                  className='bg-white'
                >
                  <AccordionTrigger>Review</AccordionTrigger>
                  <AccordionContent className='flex flex-col gap-[18px]'>
                    <StyledText
                      value='Review'
                      onClick={() => setCurrentStep(5)}
                      disabled={currentStep < 5}
                    />
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
          <div
            className={cn(
              'h-full w-full overflow-hidden p-1 md:rounded-[40px]',
              'from-[#B2CCD2] to-[#AA9BCA] md:bg-gradient-to-b',
            )}
          >
            <div className='relative flex h-full w-full items-center justify-center overflow-hidden bg-cover bg-top bg-no-repeat md:min-h-screen md:rounded-[36px] md:bg-[url(/images/gigs/register/bgright.png)] md:px-[30px] md:py-[100px]'>
              <FormProvider {...methods}>
                <form className='z-20 w-full' onSubmit={handleSubmit(onSubmit)}>
                  {currentStep === 1 && <NamaBand />}
                  {currentStep === 2 && <Kontak />}
                  {currentStep === 3 && <Anggota />}
                  {currentStep === 4 && <FotoBand />}
                  {currentStep <= 4 && (
                    <div className='mt-10 flex flex-col-reverse items-center justify-between gap-4 md:flex-row'>
                      {currentStep !== 1 && (
                        <Button
                          variant='outlined'
                          size='large'
                          appearance='normal'
                          leftIcon={ArrowLeft}
                          className='max-md:w-full max-md:py-2'
                          onClick={() => setCurrentStep(currentStep - 1)}
                        >
                          Kembali
                        </Button>
                      )}
                      <Button
                        variant='success'
                        size='large'
                        appearance='normal'
                        rightIcon={ArrowRight}
                        onClick={nextStep}
                        className='ml-auto flex max-md:w-full max-md:py-2'
                      >
                        Lanjutkan
                      </Button>
                    </div>
                  )}
                  {currentStep > 4 && (
                    <Review
                      setCurrentPage={setCurrentStep}
                      currentPage={currentStep}
                    />
                  )}
                  {currentStep > 4 && (
                    <Button
                      variant='success'
                      type='submit'
                      size='large'
                      isLoading={isPending}
                      appearance='normal'
                      rightIcon={ThumbsUp}
                      className='mt-10 flex w-full justify-between text-grey-purple-50 max-md:px-6 max-md:py-6'
                    >
                      <Typography
                        variant='b1'
                        weight='bold'
                        font='Helvetica'
                        className='md:-px-[2px] text-grey-purple-50 max-md:text-[20px] md:py-2'
                      >
                        Selesaikan Registrasi
                      </Typography>
                    </Button>
                  )}
                </form>
              </FormProvider>

              <NextImage
                src='/gigs/register/purpleflower.png'
                alt='Texture'
                width={1440}
                height={1024}
                className='absolute left-0 top-0 w-[40%] max-md:hidden'
              />
              <NextImage
                src='/gigs/register/whiteflower.png'
                alt='Texture'
                width={1440}
                height={1024}
                className='absolute bottom-0 left-0 w-[35%] max-md:hidden'
              />
              <NextImage
                src='/gigs/register/pinkflower.png'
                alt='Texture'
                width={1440}
                height={1024}
                className='absolute right-0 top-[6.3%] w-[33%] max-md:hidden'
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
