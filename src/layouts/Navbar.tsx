'use client';
import { ChevronDown, HomeIcon, LogOut, Menu, UserRound } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import React from 'react';

import Button from '@/components/buttons/Button';
import IconButton from '@/components/buttons/IconButton';
import ButtonLink from '@/components/links/ButtonLink';
import UnstyledLink from '@/components/links/UnstyledLink';
import NextImage from '@/components/NextImage';
import { showToast } from '@/components/Toast';
import Typography from '@/components/Typography';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { eventContents } from '@/lib/contents/layout';
import { getToken } from '@/lib/cookies';
import { cn } from '@/lib/utils';
import useAuthStore from '@/store/useAuthStore';

export default function Navbar() {
  const token = getToken();
  const [isLogin, setIsLogin] = useState<boolean>(false);
  const role = useAuthStore.useUser()?.role;

  const logout = useAuthStore.useLogout();
  const router = useRouter();

  useEffect(() => {
    if (token) setIsLogin(true);
  }, [token]);

  const handleLogout = () => {
    logout();
    showToast('Logout success!', 'You have successfully logged out', 'SUCCESS');
    router.replace('/');
  };

  return (
    <section className='sticky top-0 z-[100] flex w-full justify-between bg-white px-6 shadow-soft-grey lg:px-16'>
      <NavigationMenu
        containerClassName='top-[4.25rem] md:hidden max-md:fixed max-md:w-full max-md:top-[4.5rem] max-h-[calc(100vh-72px)]'
        menuClassName='md:!w-[426px] max-md:!h-auto max-md:overflow-y-auto'
        className='z-40 md:hidden'
      >
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger className='my-6 h-fit rounded-none p-0 hover:bg-typo-colorful-blue focus:bg-typo-colorful-blue active:bg-typo-colorful-blue md:hidden'>
              <Menu className='relative text-2xl text-typo-colorful-pink md:hidden' />
            </NavigationMenuTrigger>
            <NavigationMenuContent className='relative !w-full bg-white'>
              <UnstyledLink href='/'>
                <NextImage
                  width={426}
                  height={248}
                  src={'/navbar-footer/Paper1.png'}
                  alt='paper'
                  className='absolute z-40 h-full w-full'
                  imgClassName='h-full w-full'
                />
              </UnstyledLink>
              <div className='relative z-50 flex h-[88vh] flex-col justify-between p-6'>
                <div className='relative flex flex-col gap-6'>
                  <UnstyledLink href='/' className='group relative w-fit'>
                    <Typography
                      as={'p'}
                      weight='bold'
                      variant='t1'
                      className='relative z-10 -rotate-[4deg] text-[22px] text-typo-colorful-blue'
                    >
                      Home
                    </Typography>
                    <span className='absolute inset-0 h-full w-0 bg-typo-colorful-pink transition-all duration-200 ease-in group-hover:w-full'></span>
                  </UnstyledLink>
                  <UnstyledLink
                    href='/whats-on'
                    className='group relative w-fit'
                  >
                    <Typography
                      as={'p'}
                      weight='bold'
                      variant='t1'
                      className='relative z-10 -rotate-[4deg] text-[22px] text-typo-colorful-purple'
                    >
                      What&apos;s On
                    </Typography>
                    <span className='absolute inset-0 h-full w-0 bg-typo-colorful-light-blue transition-all duration-200 ease-in group-hover:w-full'></span>
                  </UnstyledLink>
                  <Accordion type='single' collapsible>
                    <AccordionItem
                      value='item-1'
                      className='rounded-none border-0 p-0'
                    >
                      <AccordionTrigger isArrow={false} className='group p-0'>
                        <div className='relative flex w-fit rotate-[3deg]'>
                          <Typography
                            as={'p'}
                            weight='bold'
                            variant='t1'
                            className='relative z-10 text-[22px] text-typo-colorful-pink'
                          >
                            Events
                          </Typography>
                          <ChevronDown
                            className='relative z-10 ml-1 h-6 w-6 rotate-180 text-typo-colorful-pink transition duration-75 ease-in group-data-[state=open]:rotate-0'
                            aria-hidden='true'
                          />
                          <span className='absolute inset-0 h-full w-0 bg-typo-colorful-blue transition-all duration-200 ease-in group-data-[state=open]:w-full'></span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent accordionClassName='p-0 border-0  animate-accordion-down origin-top'>
                        <div className='relative flex flex-col gap-2 p-6'>
                          {eventContents.map((event, index) => (
                            <UnstyledLink
                              key={index}
                              href={event.href}
                              className='w-full p-2 hover:bg-info-dark'
                            >
                              <Typography
                                as={'p'}
                                weight='bold'
                                variant='t1'
                                className={cn('text-[22px]', event.color)}
                              >
                                {event.name}
                              </Typography>
                            </UnstyledLink>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                  {isLogin && role === 'admin' && (
                    <UnstyledLink
                      href='/admin'
                      className='group relative w-fit'
                    >
                      <Typography
                        as={'p'}
                        weight='bold'
                        variant='t1'
                        className='relative z-10 -rotate-[4deg] text-[22px] text-grey-purple-900'
                      >
                        Dashboard
                      </Typography>
                      <span className='absolute inset-0 h-full w-0 bg-typo-colorful-pink transition-all duration-200 ease-in group-hover:w-full'></span>
                    </UnstyledLink>
                  )}
                </div>
                {!isLogin ? (
                  <div className='flex flex-col gap-6'>
                    <ButtonLink
                      href='/auth/login'
                      size='large'
                      className='py-4 text-lg font-normal leading-none text-white'
                    >
                      Login
                    </ButtonLink>
                    <ButtonLink
                      href='/auth/register'
                      variant='outlined'
                      size='large'
                      className={cn(
                        'bg-grey-purple-50 py-[14px] text-lg font-normal leading-none text-grey-purple-900',
                        'hover:border-success-dark hover:bg-success-dark hover:text-white',
                        'active:border-success-dark active:bg-success-dark active:text-white',
                      )}
                    >
                      Sign Up
                    </ButtonLink>
                  </div>
                ) : (
                  <div className='flex flex-col'>
                    <Button
                      variant='danger'
                      rightIcon={LogOut}
                      size='large'
                      className='flex justify-between p-4 text-lg font-normal leading-none text-white'
                      onClick={handleLogout}
                    >
                      Logout
                    </Button>
                  </div>
                )}
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <UnstyledLink href='/' className='flex items-center'>
        <NextImage
          width={552}
          height={388}
          src={'/navbar-footer/LogoITSEXPO.png'}
          alt='Logo ITS EXPO'
          className='flex max-w-[56px] items-center md:max-w-[137px]'
        />
      </UnstyledLink>
      <div className='my-6 flex items-center justify-between gap-6 max-md:hidden'>
        <UnstyledLink href='/' className='group relative'>
          <Typography
            as='p'
            weight='bold'
            variant='t1'
            className='relative z-10 -rotate-[4deg] text-typo-colorful-blue'
          >
            Home
          </Typography>
          <span className='absolute inset-0 h-full w-0 bg-typo-colorful-pink transition-all duration-200 ease-in group-hover:w-full'></span>
        </UnstyledLink>
        <UnstyledLink href='/whats-on' className='group relative'>
          <Typography
            as='p'
            weight='bold'
            variant='t1'
            className='relative z-10 -rotate-[4deg] text-typo-colorful-purple'
          >
            What&apos;s On
          </Typography>
          <span className='absolute inset-0 h-full w-0 bg-typo-colorful-light-blue transition-all duration-200 ease-in group-hover:w-full'></span>
        </UnstyledLink>
        <NavigationMenu
          containerClassName='top-[4.25rem]'
          menuClassName={cn(
            'menu-content-navbar',
            isLogin ? '!w-[226px]' : '!w-[426px]',
          )}
        >
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className='group relative rotate-[3deg] rounded-none p-0'>
                <Typography
                  as={'p'}
                  weight='bold'
                  variant='t1'
                  className='relative z-10 text-typo-colorful-pink'
                >
                  Events
                </Typography>
                <ChevronDown
                  className='relative z-10 ml-1 h-6 w-6 rotate-180 text-typo-colorful-pink transition duration-75 ease-in group-data-[state=open]:rotate-0'
                  aria-hidden='true'
                />
                <span className='absolute inset-0 h-full w-0 bg-typo-colorful-blue transition-all duration-200 ease-in group-data-[state=open]:w-full'></span>
              </NavigationMenuTrigger>
              <NavigationMenuContent className={'relative !w-full bg-white'}>
                <NextImage
                  width={426}
                  height={248}
                  src={'/navbar-footer/Paper1.png'}
                  alt='paper'
                  className='absolute z-40 h-full w-full'
                  imgClassName='h-full'
                />
                <div className='relative z-50 flex flex-col gap-2 p-6'>
                  {eventContents.map((event, index) => (
                    <UnstyledLink
                      key={index}
                      href={event.href}
                      className='w-full p-2 hover:bg-info-dark'
                    >
                      <Typography
                        as={'p'}
                        weight='bold'
                        variant='t1'
                        className={event.color}
                      >
                        {event.name}
                      </Typography>
                    </UnstyledLink>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            {isLogin && (
              <NavigationMenuItem>
                <NavigationMenuTrigger>
                  <IconButton Icon={UserRound} className='bg-light-blue-700' />
                </NavigationMenuTrigger>
                <NavigationMenuContent className='relative !w-full bg-white'>
                  <NextImage
                    width={426}
                    height={248}
                    src={'/navbar-footer/Paper1.png'}
                    alt='paper'
                    className='absolute z-40 h-full w-full'
                    imgClassName='h-full'
                  />
                  <div className='relative z-50 flex w-full flex-col gap-2 p-6'>
                    {role === 'admin' && (
                      <ButtonLink
                        href='/admin'
                        variant='outlined'
                        rightIcon={HomeIcon}
                        rightIconClassName='ml-2'
                        className='flex justify-between'
                      >
                        Dashboard
                      </ButtonLink>
                    )}
                    <Button
                      variant='danger'
                      rightIcon={LogOut}
                      onClick={handleLogout}
                      className='flex justify-between'
                    >
                      Logout
                    </Button>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            )}
          </NavigationMenuList>
        </NavigationMenu>
        {!isLogin && (
          <>
            <ButtonLink
              href='/auth/login'
              size='large'
              className='py-[14px] text-lg font-normal text-white md:leading-none'
            >
              Login
            </ButtonLink>
            <ButtonLink
              href='/auth/register'
              variant='outlined'
              size='large'
              className={cn(
                'text-lg font-normal text-grey-purple-900 md:leading-none',
                'hover:border-success-dark hover:bg-success-dark hover:text-white',
                'active:border-success-dark active:bg-success-dark active:text-white',
              )}
            >
              Sign Up
            </ButtonLink>
          </>
        )}
      </div>
    </section>
  );
}
