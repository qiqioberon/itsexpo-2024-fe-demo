import NextImage from '@/components/NextImage';

export default function RegisterSandboxPageLayout() {
  return (
    <div
      className='flex h-screen w-screen items-center justify-center'
      style={{
        background:
          "url('/register/background.png') center center / cover no-repeat",
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <div className='h-full w-1/2 overflow-hidden bg-cover'>
        <NextImage
          src='/register/title.png'
          alt='Title'
          width={831}
          height={552}
          className='z-20 scale-50 lg:scale-75 xl:scale-100'
          imgClassName='absolute'
          priority
        />
      </div>
    </div>
  );
}
