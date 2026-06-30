import { ArrowRight, Globe, Plus } from 'lucide-react';
import * as React from 'react';

import Button from '@/components/buttons/Button';
import IconButton from '@/components/buttons/IconButton';
import ButtonLink from '@/components/links/ButtonLink';
import IconLink from '@/components/links/IconLink';
import PrimaryLink from '@/components/links/PrimaryLink';
import Typography from '@/components/Typography';

export default function ButtonPage() {
  return (
    <main className='min-h-screen items-center justify-center bg-typo-normal-white py-20'>
      <section className='flex flex-col gap-8 px-24'>
        <div>
          <Typography as='h2' variant='h2'>
            Button Info
          </Typography>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='info'
              size='large'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </Button>
            <Button
              variant='info'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </Button>
            <Button
              variant='info'
              size='small'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </Button>
            <IconButton
              variant='info'
              size='large'
              appearance='light'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='info'
              appearance='light'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='info'
              size='small'
              appearance='light'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='info'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </Button>
            <Button variant='info' leftIcon={Plus} rightIcon={ArrowRight}>
              Info Button
            </Button>
            <Button
              variant='info'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </Button>
            <IconButton variant='info' size='large' Icon={Globe}></IconButton>
            <IconButton variant='info' Icon={Globe}></IconButton>
            <IconButton variant='info' size='small' Icon={Globe}></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='info'
              size='large'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </Button>
            <Button
              variant='info'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </Button>
            <Button
              variant='info'
              size='small'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </Button>
            <IconButton
              variant='info'
              size='large'
              appearance='dark'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='info'
              appearance='dark'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='info'
              size='small'
              appearance='dark'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='info'
              size='large'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </Button>
            <Button
              variant='info'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </Button>
            <Button
              variant='info'
              size='small'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </Button>
            <IconButton
              variant='info'
              size='large'
              appearance='outlined'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='info'
              appearance='outlined'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='info'
              size='small'
              appearance='outlined'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='info'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Info Disabled
            </Button>
            <Button
              variant='info'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Info Disabled
            </Button>
            <Button
              variant='info'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Info Disabled
            </Button>
            <IconButton
              variant='info'
              size='large'
              Icon={Globe}
              disabled
            ></IconButton>
            <IconButton variant='info' Icon={Globe} disabled></IconButton>
            <IconButton
              variant='info'
              size='small'
              Icon={Globe}
              disabled
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='info'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Info Disabled
            </Button>
            <Button
              variant='info'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Info Disabled
            </Button>
            <Button
              variant='info'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Info Disabled
            </Button>
            <IconButton
              variant='info'
              size='large'
              Icon={Globe}
              isLoading
            ></IconButton>
            <IconButton variant='info' Icon={Globe} isLoading></IconButton>
            <IconButton
              variant='info'
              size='small'
              Icon={Globe}
              isLoading
            ></IconButton>
          </div>
        </div>
        <div>
          <Typography as='h2' variant='h2'>
            Button Success
          </Typography>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='success'
              size='large'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </Button>
            <Button
              variant='success'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </Button>
            <Button
              variant='success'
              size='small'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </Button>
            <IconButton
              variant='success'
              size='large'
              appearance='light'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='success'
              appearance='light'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='success'
              size='small'
              appearance='light'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='success'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </Button>
            <Button variant='success' leftIcon={Plus} rightIcon={ArrowRight}>
              Success Button
            </Button>
            <Button
              variant='success'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </Button>
            <IconButton
              variant='success'
              size='large'
              Icon={Globe}
            ></IconButton>
            <IconButton variant='success' Icon={Globe}></IconButton>
            <IconButton
              variant='success'
              size='small'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='success'
              size='large'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </Button>
            <Button
              variant='success'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </Button>
            <Button
              variant='success'
              size='small'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </Button>
            <IconButton
              variant='success'
              size='large'
              appearance='dark'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='success'
              appearance='dark'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='success'
              size='small'
              appearance='dark'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='success'
              size='large'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </Button>
            <Button
              variant='success'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </Button>
            <Button
              variant='success'
              size='small'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </Button>
            <IconButton
              variant='success'
              size='large'
              appearance='outlined'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='success'
              appearance='outlined'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='success'
              size='small'
              appearance='outlined'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='success'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Success Disabled
            </Button>
            <Button
              variant='success'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Success Disabled
            </Button>
            <Button
              variant='success'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Success Disabled
            </Button>
            <IconButton
              variant='success'
              size='large'
              Icon={Globe}
              disabled
            ></IconButton>
            <IconButton variant='success' Icon={Globe} disabled></IconButton>
            <IconButton
              variant='success'
              size='small'
              Icon={Globe}
              disabled
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='success'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Success Disabled
            </Button>
            <Button
              variant='success'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Success Disabled
            </Button>
            <Button
              variant='success'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Success Disabled
            </Button>
            <IconButton
              variant='success'
              size='large'
              Icon={Globe}
              isLoading
            ></IconButton>
            <IconButton variant='success' Icon={Globe} isLoading></IconButton>
            <IconButton
              variant='success'
              size='small'
              Icon={Globe}
              isLoading
            ></IconButton>
          </div>
        </div>
        <div>
          <Typography as='h2' variant='h2'>
            Button Danger
          </Typography>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='danger'
              size='large'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </Button>
            <Button
              variant='danger'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </Button>
            <Button
              variant='danger'
              size='small'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </Button>
            <IconButton
              variant='danger'
              size='large'
              appearance='light'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='danger'
              appearance='light'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='danger'
              size='small'
              appearance='light'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='danger'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </Button>
            <Button variant='danger' leftIcon={Plus} rightIcon={ArrowRight}>
              Danger Button
            </Button>
            <Button
              variant='danger'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </Button>
            <IconButton variant='danger' size='large' Icon={Globe}></IconButton>
            <IconButton variant='danger' Icon={Globe}></IconButton>
            <IconButton variant='danger' size='small' Icon={Globe}></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='danger'
              size='large'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </Button>
            <Button
              variant='danger'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </Button>
            <Button
              variant='danger'
              size='small'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </Button>
            <IconButton
              variant='danger'
              size='large'
              appearance='dark'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='danger'
              appearance='dark'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='danger'
              size='small'
              appearance='dark'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='danger'
              size='large'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </Button>
            <Button
              variant='danger'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </Button>
            <Button
              variant='danger'
              size='small'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </Button>
            <IconButton
              variant='danger'
              size='large'
              appearance='outlined'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='danger'
              appearance='outlined'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='danger'
              size='small'
              appearance='outlined'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='danger'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Danger Disabled
            </Button>
            <Button
              variant='danger'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Danger Disabled
            </Button>
            <Button
              variant='danger'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Danger Disabled
            </Button>
            <IconButton
              variant='danger'
              size='large'
              disabled
              Icon={Globe}
            ></IconButton>
            <IconButton variant='danger' disabled Icon={Globe}></IconButton>
            <IconButton
              variant='danger'
              size='small'
              disabled
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='danger'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Danger Disabled
            </Button>
            <Button
              variant='danger'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Danger Disabled
            </Button>
            <Button
              variant='danger'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Danger Disabled
            </Button>
            <IconButton
              variant='danger'
              size='large'
              isLoading
              Icon={Globe}
            ></IconButton>
            <IconButton variant='danger' isLoading Icon={Globe}></IconButton>
            <IconButton
              variant='danger'
              size='small'
              isLoading
              Icon={Globe}
            ></IconButton>
          </div>
        </div>
        <div>
          <Typography as='h2' variant='h2'>
            Button Warning
          </Typography>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='warning'
              size='large'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </Button>
            <Button
              variant='warning'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </Button>
            <Button
              variant='warning'
              size='small'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </Button>
            <IconButton
              variant='warning'
              size='large'
              appearance='light'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='warning'
              appearance='light'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='warning'
              size='small'
              appearance='light'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='warning'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </Button>
            <Button variant='warning' leftIcon={Plus} rightIcon={ArrowRight}>
              Warning Button
            </Button>
            <Button
              variant='warning'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </Button>
            <IconButton
              variant='warning'
              size='large'
              Icon={Globe}
            ></IconButton>
            <IconButton variant='warning' Icon={Globe}></IconButton>
            <IconButton
              variant='warning'
              size='small'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='warning'
              size='large'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </Button>
            <Button
              variant='warning'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </Button>
            <Button
              variant='warning'
              size='small'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </Button>
            <IconButton
              variant='warning'
              size='large'
              appearance='dark'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='warning'
              appearance='dark'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='warning'
              size='small'
              appearance='dark'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='warning'
              size='large'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </Button>
            <Button
              variant='warning'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </Button>
            <Button
              variant='warning'
              size='small'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </Button>
            <IconButton
              variant='warning'
              size='large'
              appearance='outlined'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='warning'
              appearance='outlined'
              Icon={Globe}
            ></IconButton>
            <IconButton
              variant='warning'
              size='small'
              appearance='outlined'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='warning'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Warning Disabled
            </Button>
            <Button
              variant='warning'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Warning Disabled
            </Button>
            <Button
              variant='warning'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Warning Disabled
            </Button>
            <IconButton
              variant='warning'
              size='large'
              disabled
              Icon={Globe}
            ></IconButton>
            <IconButton variant='warning' disabled Icon={Globe}></IconButton>
            <IconButton
              variant='warning'
              size='small'
              disabled
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='warning'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Warning Disabled
            </Button>
            <Button
              variant='warning'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Warning Disabled
            </Button>
            <Button
              variant='warning'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Warning Disabled
            </Button>
            <IconButton
              variant='warning'
              size='large'
              isLoading
              Icon={Globe}
            ></IconButton>
            <IconButton variant='warning' isLoading Icon={Globe}></IconButton>
            <IconButton
              variant='warning'
              size='small'
              isLoading
              Icon={Globe}
            ></IconButton>
          </div>
        </div>
        <div>
          <Typography as='h2' variant='h2'>
            Button Outlined
          </Typography>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='outlined'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Outlined Button
            </Button>
            <Button variant='outlined' leftIcon={Plus} rightIcon={ArrowRight}>
              Outlined Button
            </Button>
            <Button
              variant='outlined'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Outlined Button
            </Button>
            <IconButton
              variant='outlined'
              size='large'
              Icon={Globe}
            ></IconButton>
            <IconButton variant='outlined' Icon={Globe}></IconButton>
            <IconButton
              variant='outlined'
              size='small'
              Icon={Globe}
            ></IconButton>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='outlined'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Outlined Button
            </Button>
            <Button
              variant='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Outlined Button
            </Button>
            <Button
              variant='outlined'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              isLoading
            >
              Outlined Button
            </Button>
            <IconButton
              variant='outlined'
              size='large'
              Icon={Globe}
              isLoading
            ></IconButton>
            <IconButton variant='outlined' Icon={Globe} isLoading></IconButton>
            <IconButton
              variant='outlined'
              size='small'
              Icon={Globe}
              isLoading
            ></IconButton>
          </div>
        </div>
        <div>
          <Typography as='h2' variant='h2'>
            Button Disabled
          </Typography>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='disabled'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Disabled Button
            </Button>
            <Button
              variant='disabled'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Disabled Button
            </Button>
            <Button
              variant='disabled'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
              disabled
            >
              Disabled Button
            </Button>
            <IconButton
              variant='disabled'
              size='large'
              Icon={Globe}
              disabled
            ></IconButton>
            <IconButton variant='disabled' Icon={Globe} disabled></IconButton>
            <IconButton
              variant='disabled'
              size='small'
              Icon={Globe}
              disabled
            ></IconButton>
          </div>
        </div>
      </section>
      <section className='mt-20 flex flex-col gap-8 px-24'>
        <div>
          <Typography as='h2' variant='h2'>
            Button Link Info
          </Typography>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='info'
              size='large'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='info'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='info'
              size='small'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </ButtonLink>
            <PrimaryLink appearance='light' size='large' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink appearance='light' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink appearance='light' size='small' href='/'>
              Text Only
            </PrimaryLink>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='info'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='info'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='info'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </ButtonLink>
            <PrimaryLink size='large' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink href='/'>Text Only</PrimaryLink>
            <PrimaryLink size='small' href='/'>
              Text Only
            </PrimaryLink>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='info'
              size='large'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='info'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='info'
              size='small'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </ButtonLink>
            <PrimaryLink appearance='dark' size='large' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink appearance='dark' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink appearance='dark' size='small' href='/'>
              Text Only
            </PrimaryLink>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='info'
              size='large'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='info'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='info'
              size='small'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Info Button
            </ButtonLink>
          </div>
        </div>
        <div>
          <Typography as='h2' variant='h2'>
            Button Link Success
          </Typography>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='success'
              size='large'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='success'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='success'
              size='small'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </ButtonLink>
            <PrimaryLink
              variant='success'
              appearance='light'
              size='large'
              href='/'
            >
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='success' appearance='light' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink
              variant='success'
              appearance='light'
              size='small'
              href='/'
            >
              Text Only
            </PrimaryLink>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='success'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='success'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='success'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </ButtonLink>
            <PrimaryLink variant='success' size='large' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='success' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='success' size='small' href='/'>
              Text Only
            </PrimaryLink>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='success'
              size='large'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='success'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='success'
              size='small'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </ButtonLink>
            <PrimaryLink
              variant='success'
              appearance='dark'
              size='large'
              href='/'
            >
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='success' appearance='dark' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink
              variant='success'
              appearance='dark'
              size='small'
              href='/'
            >
              Text Only
            </PrimaryLink>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='success'
              size='large'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='success'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='success'
              size='small'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Success Button
            </ButtonLink>
          </div>
        </div>
        <div>
          <Typography as='h2' variant='h2'>
            Button Link Danger
          </Typography>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='danger'
              size='large'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='danger'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='danger'
              size='small'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </ButtonLink>
            <PrimaryLink
              variant='danger'
              appearance='light'
              size='large'
              href='/'
            >
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='danger' appearance='light' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink
              variant='danger'
              appearance='light'
              size='small'
              href='/'
            >
              Text Only
            </PrimaryLink>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='danger'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='danger'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='danger'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </ButtonLink>
            <PrimaryLink variant='danger' size='large' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='danger' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='danger' size='small' href='/'>
              Text Only
            </PrimaryLink>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='danger'
              size='large'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='danger'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='danger'
              size='small'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </ButtonLink>
            <PrimaryLink
              variant='danger'
              appearance='dark'
              size='large'
              href='/'
            >
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='danger' appearance='dark' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink
              variant='danger'
              appearance='dark'
              size='small'
              href='/'
            >
              Text Only
            </PrimaryLink>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='danger'
              size='large'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='danger'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='danger'
              size='small'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Danger Button
            </ButtonLink>
          </div>
        </div>
        <div>
          <Typography as='h2' variant='h2'>
            Button Link Warning
          </Typography>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='warning'
              size='large'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='warning'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='warning'
              size='small'
              appearance='light'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </ButtonLink>
            <PrimaryLink
              variant='warning'
              appearance='light'
              size='large'
              href='/'
            >
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='warning' appearance='light' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink
              variant='warning'
              appearance='light'
              size='small'
              href='/'
            >
              Text Only
            </PrimaryLink>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <Button
              variant='warning'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </Button>
            <ButtonLink
              href='/'
              variant='warning'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='warning'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </ButtonLink>
            <PrimaryLink variant='warning' size='large' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='warning' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='warning' size='small' href='/'>
              Text Only
            </PrimaryLink>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='warning'
              size='large'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='warning'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='warning'
              size='small'
              appearance='dark'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </ButtonLink>
            <PrimaryLink
              variant='warning'
              appearance='dark'
              size='large'
              href='/'
            >
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='warning' appearance='dark' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink
              variant='warning'
              appearance='dark'
              size='small'
              href='/'
            >
              Text Only
            </PrimaryLink>
          </div>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='warning'
              size='large'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='warning'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='warning'
              size='small'
              appearance='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Warning Button
            </ButtonLink>
          </div>
        </div>
        <div>
          <Typography as='h2' variant='h2'>
            Button Outlined
          </Typography>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='outlined'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Outlined Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='outlined'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Outlined Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='outlined'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Outlined Button
            </ButtonLink>
          </div>
        </div>
        <div>
          <Typography as='h2' variant='h2'>
            Button Disabled
          </Typography>
          <div className='mt-3 flex flex-wrap items-end gap-3'>
            <ButtonLink
              href='/'
              variant='disabled'
              size='large'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Disabled Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='disabled'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Disabled Button
            </ButtonLink>
            <ButtonLink
              href='/'
              variant='disabled'
              size='small'
              leftIcon={Plus}
              rightIcon={ArrowRight}
            >
              Disabled Button
            </ButtonLink>
            <PrimaryLink
              variant='disabled'
              appearance='light'
              size='large'
              href='/'
            >
              Text Only
            </PrimaryLink>
            <PrimaryLink variant='disabled' appearance='light' href='/'>
              Text Only
            </PrimaryLink>
            <PrimaryLink
              variant='disabled'
              appearance='light'
              size='small'
              href='/'
            >
              Text Only
            </PrimaryLink>
          </div>
        </div>
      </section>
      <section className='mt-20 flex flex-col gap-8 px-24'>
        <Typography as='h2' variant='h2'>
          Icon Button Link
        </Typography>
        <div className='space-x-2'>
          <IconLink
            size='large'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink appearance='light' Icon={Globe} href='/'></IconLink>
          <IconLink
            size='small'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>

          <IconLink size='large' Icon={Globe} href='/'></IconLink>
          <IconLink Icon={Globe} href='/'></IconLink>
          <IconLink size='small' Icon={Globe} href='/'></IconLink>

          <IconLink
            size='large'
            appearance='dark'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink appearance='dark' Icon={Globe} href='/'></IconLink>
          <IconLink
            size='small'
            appearance='dark'
            Icon={Globe}
            href='/'
          ></IconLink>

          <IconLink
            size='large'
            appearance='outlined'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink appearance='outlined' Icon={Globe} href='/'></IconLink>
          <IconLink
            size='small'
            appearance='outlined'
            Icon={Globe}
            href='/'
          ></IconLink>
        </div>
        <div className='space-x-2'>
          <IconLink
            variant='success'
            size='large'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='success'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='success'
            size='small'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>

          <IconLink
            variant='success'
            size='large'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink variant='success' Icon={Globe} href='/'></IconLink>
          <IconLink
            variant='success'
            size='small'
            Icon={Globe}
            href='/'
          ></IconLink>

          <IconLink
            variant='success'
            size='large'
            appearance='dark'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='success'
            appearance='dark'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='success'
            size='small'
            appearance='dark'
            Icon={Globe}
            href='/'
          ></IconLink>

          <IconLink
            variant='success'
            size='large'
            appearance='outlined'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='success'
            appearance='outlined'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='success'
            size='small'
            appearance='outlined'
            Icon={Globe}
            href='/'
          ></IconLink>
        </div>

        <div className='space-x-2'>
          <IconLink
            variant='danger'
            size='large'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='danger'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='danger'
            size='small'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>

          <IconLink
            variant='danger'
            size='large'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink variant='danger' Icon={Globe} href='/'></IconLink>
          <IconLink
            variant='danger'
            size='small'
            Icon={Globe}
            href='/'
          ></IconLink>

          <IconLink
            variant='danger'
            size='large'
            appearance='dark'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='danger'
            appearance='dark'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='danger'
            size='small'
            appearance='dark'
            Icon={Globe}
            href='/'
          ></IconLink>

          <IconLink
            variant='danger'
            size='large'
            appearance='outlined'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='danger'
            appearance='outlined'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='danger'
            size='small'
            appearance='outlined'
            Icon={Globe}
            href='/'
          ></IconLink>
        </div>

        <div className='space-x-2'>
          <IconLink
            variant='warning'
            size='large'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='warning'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='warning'
            size='small'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>

          <IconLink
            variant='warning'
            size='large'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink variant='warning' Icon={Globe} href='/'></IconLink>
          <IconLink
            variant='warning'
            size='small'
            Icon={Globe}
            href='/'
          ></IconLink>

          <IconLink
            variant='warning'
            size='large'
            appearance='dark'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='warning'
            appearance='dark'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='warning'
            size='small'
            appearance='dark'
            Icon={Globe}
            href='/'
          ></IconLink>

          <IconLink
            variant='warning'
            size='large'
            appearance='outlined'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='warning'
            appearance='outlined'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='warning'
            size='small'
            appearance='outlined'
            Icon={Globe}
            href='/'
          ></IconLink>
        </div>

        <div className='space-x-2'>
          <IconLink
            variant='disabled'
            size='large'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='disabled'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink
            variant='disabled'
            size='small'
            appearance='light'
            Icon={Globe}
            href='/'
          ></IconLink>

          <IconLink
            variant='outlined'
            size='large'
            Icon={Globe}
            href='/'
          ></IconLink>
          <IconLink variant='outlined' Icon={Globe} href='/'></IconLink>
          <IconLink
            variant='outlined'
            size='small'
            Icon={Globe}
            href='/'
          ></IconLink>
        </div>
      </section>
    </main>
  );
}
