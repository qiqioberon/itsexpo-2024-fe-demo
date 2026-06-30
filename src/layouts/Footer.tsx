import IconLink from '@/components/links/IconLink';
import UnstyledLink from '@/components/links/UnstyledLink';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';
import { eventContents, socialContents } from '@/lib/contents/layout';
import { cn } from '@/lib/utils';
export default function Footer() {
  return (
    <footer className='relative flex w-full justify-center bg-blue-500 px-5 pb-24 pt-10 md:px-20'>
      <NextImage
        src={'/navbar-footer/Texture.png'}
        width={1440}
        height={440}
        alt='texture'
        className='absolute left-0 top-0 z-40 h-full w-full'
        imgClassName='h-full w-screen'
      />
      <div className='z-50 w-full max-w-md md:max-w-5xl'>
        <section className='flex items-center px-5 max-md:flex-col md:justify-between'>
          <NextImage
            src={'/navbar-footer/LogoITSEXPO.png'}
            width={426}
            height={248}
            alt='paper'
            className='w-full max-w-80'
          />
          <div className='flex gap-10 max-md:mt-12 max-md:w-full max-md:flex-wrap max-md:justify-between'>
            <div>
              <Typography
                as={'p'}
                weight='bold'
                variant='b2'
                className='text-lg text-typo-normal-white'
              >
                Quick links
              </Typography>
              <div className='mt-4 flex flex-col gap-6'>
                <UnstyledLink href='/'>
                  <Typography
                    as={'p'}
                    variant='b3'
                    className='text-base text-typo-normal-secondary'
                  >
                    HOME
                  </Typography>
                </UnstyledLink>
                <UnstyledLink href='/whats-on'>
                  <Typography
                    as={'p'}
                    variant='b3'
                    className='text-base text-typo-normal-secondary'
                  >
                    WHAT&apos;S ON
                  </Typography>
                </UnstyledLink>
                <UnstyledLink href='/auth/login'>
                  <Typography
                    as={'p'}
                    variant='b3'
                    className='text-base text-typo-normal-secondary'
                  >
                    LOG IN
                  </Typography>
                </UnstyledLink>
                <UnstyledLink href='/auth/register'>
                  <Typography
                    as={'p'}
                    variant='b3'
                    className='text-base text-typo-normal-secondary'
                  >
                    SIGN UP
                  </Typography>
                </UnstyledLink>
              </div>
            </div>
            <div>
              <Typography
                as={'p'}
                weight='bold'
                variant='b2'
                className='text-lg text-typo-normal-white'
              >
                Events
              </Typography>
              <div className='mt-4 flex flex-col gap-6'>
                {eventContents.map((event, index) => (
                  <UnstyledLink href={event.href} key={index}>
                    <Typography
                      as={'p'}
                      variant='b3'
                      weight='bold'
                      className={cn('text-base', event.color)}
                    >
                      {event.name}
                    </Typography>
                  </UnstyledLink>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className='mt-10 flex items-center border-t border-typo-normal-white pt-10 max-lg:flex-col-reverse max-lg:gap-6 lg:justify-between'>
          <Typography
            variant='b1'
            weight='bold'
            className='text-base text-typo-normal-white'
          >
            © ITS EXPO 2024 | All right reserved
          </Typography>
          <div className='flex gap-4 max-md:flex-wrap max-md:justify-center'>
            {socialContents.map((social, index) => (
              <IconLink
                key={index}
                Icon={social.icon}
                href={social.href}
                variant='outlined'
                className='h-10 w-10 border-0 bg-white text-2xl text-black hover:bg-black hover:text-white'
              />
            ))}
          </div>
        </section>
      </div>
    </footer>
  );
}
