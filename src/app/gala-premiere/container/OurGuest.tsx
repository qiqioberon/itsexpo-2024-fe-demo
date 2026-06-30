import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';

export default function OurGuest() {
  return (
    <div className='relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-pink-200 to-light-purple-active py-20'>
      <div className='relative z-40 mx-5 flex max-w-[1000px] translate-y-20 flex-col rounded-[50px] bg-[#F0577F] px-5 py-5 shadow-[5px_5px_5px_0px_rgba(1,1,1,0.5)] sm:px-10 md:mx-10 md:gap-5 md:px-24 md:py-10 lg:px-32'>
        <div className='flex flex-col items-center justify-center self-end'>
          <Typography
            variant='d2'
            weight='bold'
            className='text-4xl text-lime-green-500'
          >
            YPAB
          </Typography>
          <Typography variant='t1' className='text-typo-normal-white'>
            Yayasan Pendidikan Anak Buta
          </Typography>
        </div>
        <Typography
          variant='b1'
          className='text-justify text-typo-normal-white'
        >
          <span className='font-bold'>YPAB (Yayasan Pendidikan Anak Buta)</span>{' '}
          merupakan sebuah sekolah yang berlokasi di Jalan Gebang Putih No.5
          Surabaya yang menampung{' '}
          <span className='font-bold'>
            anak&quot; luar biasa penyandang Tunanetra
          </span>
          . Disana mereka{' '}
          <span className='font-bold'>
            tidak hanya bersekolah namun juga melakukan kegiatan lain yang tidak
            kalah hebatnya dengan sekolah biasa
          </span>{' '}
          dan hebatnya lagi, mereka memiliki{' '}
          <span className='font-bold'>banyak prestasi</span> terutama di{' '}
          <span className='font-bold'>
            bidang vokal dan bermain alat musik angklung
          </span>
        </Typography>
        <NextImage
          src='/gala-premier/ourguest.png'
          alt='ourguest'
          width={781}
          height={467}
          className='absolute -left-[7%] w-[80%] max-sm:-translate-y-[75%] sm:-top-[80%] md:-top-[50%] lg:-top-[70%]'
        />
      </div>
      <NextImage
        src='/gala-premier/flower7.png'
        alt='flower'
        width={515}
        height={749}
        className='absolute bottom-0 left-0 z-50 w-[30%] sm:w-[20%]'
      />
    </div>
  );
}
