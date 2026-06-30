'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import * as React from 'react';

import NextImage from '@/components/NextImage';

import OurEventCard from '../components/OurEventCard';

gsap.registerPlugin(ScrollTrigger);

export default function OurEvent() {
  const sectionRef = React.useRef(null);

  React.useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.image-item');

      const fakeScroll = gsap.to('.gsap-slider', {
        xPercent: -90,
        ease: 'none',
        scrollTrigger: {
          trigger: '.gsap-container',
          start: 'top top',
          end: `+=${items.length * 800}px bottom`,
          pin: true,
          // markers: true,
          scrub: 1,
        },
      });

      gsap.fromTo(
        '.progress-bar',
        {
          width: '0%',
          ease: 'power1.out',
        },
        {
          width: '100%',
          ease: 'power1.out',
          overwrite: true,
          scrollTrigger: {
            containerAnimation: fakeScroll,
            trigger: '.progress-bar-wrapper',
            start: '26% 73%',
            end: '110% 90%',
            scrub: 1,
            invalidateOnRefresh: true,
            // markers: true,
          },
        },
      );

      items.forEach((_, idx) => {
        gsap.fromTo(
          '.image-' + (idx + 1),
          {
            opacity: '50%',
          },
          {
            opacity: '100%',
            scrollTrigger: {
              containerAnimation: fakeScroll,
              trigger: '.image-' + (idx + 1),
              start: 'left 50%',
              end: 'right 100%',
              scrub: 1,
              invalidateOnRefresh: true,
              // markers: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef]);

  return (
    <section
      ref={sectionRef}
      className='overflow-hidden bg-gradient-to-b from-[#B9A9D1] to-[#D8ECF0]'
    >
      <section className='gsap-container relative max-md:min-h-[844px] md:min-h-[1024px]'>
        <NextImage
          src='/main-event/our-event/texture.png'
          width={1440}
          height={1024}
          alt='texture'
          className='absolute z-10 h-full w-full max-md:hidden'
          imgClassName='h-full w-full'
          priority
        />
        <NextImage
          src='/main-event/our-event/texturemobile.png'
          width={390}
          height={844}
          alt='texture'
          className='absolute z-10 h-full w-full md:hidden'
          imgClassName='h-full w-full'
          priority
        />
        <NextImage
          src='/main-event/our-event/topright.png'
          width={1440}
          height={729}
          alt='abstract'
          className='absolute right-0 top-0 w-[76%] max-w-[1104px]'
        />
        <NextImage
          src='/main-event/our-event/butterfly.png'
          width={169}
          height={177}
          alt='abstract'
          className='absolute right-[10%] top-0 w-[11.73%] max-w-[169px] max-md:right-[6.3%] max-md:top-[30px] max-md:w-[21.8%]'
        />
        <NextImage
          src='/main-event/our-event/ourevent.png'
          width={1440}
          height={338}
          alt='Our Event'
          className='absolute left-1/2 z-30 w-[56%] max-w-[806px] -translate-x-1/2 max-md:hidden lg:-top-[80px]'
        />
        <NextImage
          src='/main-event/our-event/oureventmobile.png'
          width={1440}
          height={338}
          alt='Our Event'
          className='absolute left-1/2 top-[60px] z-30 -ml-[3.3%] w-[62.5%] -translate-x-1/2 md:hidden'
        />
        <NextImage
          src='/main-event/our-event/rightflower.png'
          width={1440}
          height={420}
          alt='rightflower'
          className='absolute right-0 top-[10%] w-[20%] max-w-[287px] max-md:top-[27.6%] max-md:w-[33%]'
        />
        <NextImage
          src='/main-event/our-event/cloud.png'
          width={1440}
          height={351}
          alt='cloud'
          className='absolute top-[13%] w-[35.5%] max-w-[511px] max-md:-left-20 max-md:top-[10%] max-md:w-[65%]'
        />
        <NextImage
          src='/main-event/our-event/star1.png'
          width={1440}
          height={250}
          alt='stars'
          className='absolute left-[12.3%] top-[18.5%] w-[2.5%] max-w-[40px] max-md:left-[13.8%] max-md:top-[5.3%] max-md:w-[5.6%]'
        />
        <NextImage
          src='/main-event/our-event/star2.png'
          width={1440}
          height={250}
          alt='stars'
          className='absolute left-[5%] top-[36%] w-[3.2%] max-w-[50px] max-md:left-[8%] max-md:top-[20%] max-md:w-[5.9%]'
        />
        <NextImage
          src='/main-event/our-event/bottomrightstar.png'
          width={1440}
          height={828}
          alt='rightbottomstar'
          className='absolute bottom-0 right-0 w-[45%] max-w-[636px] max-md:hidden'
        />
        <NextImage
          src='/main-event/our-event/bottomleftback.png'
          width={1440}
          height={740}
          alt='leftbottomback'
          className='absolute bottom-0 left-0 w-[43%] max-w-[620px] max-md:hidden'
        />
        <NextImage
          src='/main-event/our-event/bottomleftfront.png'
          width={1440}
          height={444}
          alt='leftbottomflower'
          className='absolute bottom-0 left-0 w-[25%] max-w-[355px] max-md:hidden'
        />
        <NextImage
          src='/main-event/our-event/rightbottommobile.png'
          width={1440}
          height={444}
          alt='rightbottomstar'
          className='absolute bottom-0 right-0 w-[50%] max-w-[260px] md:hidden'
        />
        <NextImage
          src='/main-event/our-event/leftbottommobile.png'
          width={1440}
          height={444}
          alt='leftbottomflower'
          className='absolute bottom-0 left-0 w-[63%] max-w-[300px] md:hidden'
        />
        <section className='gsap-slider relative z-50 ml-[57px] flex w-[650%] space-x-5 md:ml-[140px] md:w-[550%] md:space-x-7 lg:w-[400%] xl:w-[255%]'>
          {/* Progress Bar */}
          <div className='progress-bar-wrapper absolute top-[65%] ml-7 h-[15px] w-[113%] max-w-[2200px] overflow-hidden rounded-[4.5px] border border-blue-500 max-md:h-[8px] max-sm:ml-[70px] max-sm:w-[94.7%] sm:top-[85%] md:top-[45%] md:block md:max-w-[4150px] xl:top-[58%]'>
            <div className='relative h-full w-full'>
              <div className='bg-typo-white absolute z-0 h-full w-full opacity-40' />
              <div className='progress-bar relative z-10 h-full w-12 bg-blue-500' />
            </div>
          </div>
          {/* Card */}
          {sliderData.map((data, idx) => (
            <OurEventCard
              key={idx}
              data={data}
              className={`image-item image-${idx + 1}`}
            />
          ))}
        </section>
      </section>
    </section>
  );
}

export type SliderDataType = {
  imgPath: string;
  mimgPath: string;
  decorPath: string;
  title: string[];
  content: {
    title: string;
    subtitle?: string;
    description: string;
  };
};

const sliderData: SliderDataType[] = [
  {
    imgPath: '/main-event/our-event/image 1.png',
    mimgPath: '/main-event/our-event/m-image 1.png',
    decorPath: '/main-event/our-event/decor 1.png',
    title: ['Grand', 'Opening'],
    content: {
      title: 'Grand Opening',
      description:
        'Serangkaian kegiatan pembuka ITS EXPO 2024 yang bertujuan untuk memperkenalkan ITS dari aspek seni dan budaya yang ada di Indonesia menggunakan busana, tarian, dsb. Grand Opening ITS EXPO 2024 ini mengemas acara dalam bentuk Tarian Pembuka, ShowCase Baju Adat, Simbolis Pembukaan serta Penampilan Reog Ponorogo. Grand Opening ITS EXPO 2024 ini akan melibatkan UKM dan Forda untuk Tarian Pembuka serta Showcase Baju Adat dan mengundang birokrasi serta tamu undangan untuk hadir di acara pembuka ITS Expo 2024.',
    },
  },
  {
    imgPath: '/main-event/our-event/image 2.png',
    mimgPath: '/main-event/our-event/m-image 2.png',
    decorPath: '/main-event/our-event/decor 2.png',
    title: ['Wahana', 'Gelar Karya'],
    content: {
      title: 'Wahana Gelar Karya Mahasiswa :',
      subtitle: 'Voyage of Discovery',
      description:
        'Wahana yang menyajikan karya-karya mahasiswa, baik berupa proyek penelitian seperti jurnal atau makalah, karya seni, karya ilmiah, dan inovasi lainnya. Gelar karya Mahasiswa sendiri dapat menjadi ajang untuk mengapresiasi kreativitas dan memamerkan hasil karya serta keterampilan mahasiswa ITS dengan mempresentasikan karyanya kepada khalayak yang lebih luas.  ',
    },
  },
  {
    imgPath: '/main-event/our-event/image 3.png',
    mimgPath: '/main-event/our-event/m-image 3.png',
    decorPath: '/main-event/our-event/decor 3.png',
    title: ['Wahana', 'Teknologi'],
    content: {
      title: 'Wahana Teknologi',
      description:
        'Wahana yang menyuguhkan audience dengan ragam teknologi dengan menyuguhkan unsur ilmu dan budaya dalam setiap aspeknya untuk dieksplorasi. Pada wahana ini, audience dapat melihat berbagai macam teknologi canggih dan inovatif yang mencakup video mapping, robotik, kendaraan listrik, hingga zona teknologi yang interaktif. Wahana ini menjadi ajang untuk memamerkan hasil karya mahasiswa, dan eksternal dalam dunia teknologi. Pameran ini juga menjadi kesempatan untuk mengenal lebih dekat dengan ITS sebagai pusat unggulan dalam pendidikan dan penelitian teknologi di Indonesia',
    },
  },
  {
    imgPath: '/main-event/our-event/image 7.png',
    mimgPath: '/main-event/our-event/m-image 7.png',
    decorPath: '/main-event/our-event/decor 4.png',
    title: ['Wahana', 'Seni'],
    content: {
      title: 'Wahana Seni :',
      subtitle: 'The Journey of Blooms',
      description:
        'Wahana seni bertujuan untuk menyediakan wadah kolaborasi kreativitas keluarga mahasiswa ITS dalam mengekspresikan seni. Wahana seni dibagi menjadi dua sesi utama yaitu The Experimental yang menyajikan konsep-konsep yang berhubungan dengan eksperimen interaktif dengan indra para audiens, yakni Kinetic Sand, Instalasi Air Ship, Thermal Shadows, dan Air Experimental dan The Expeditors yang terdiri dari 3 konsep besar, yaitu: Big Flowers Installation, Pictura Artem, dan Pameran 2D Lukisan. Pengunjung akan dilibatkan untuk berkolaborasi dalam Pictura Artem atau paint by number. Diikuti dengan pameran lukisan dari salah satu seniman ternama yang ada di Kota Surabaya.',
    },
  },
  {
    imgPath: '/main-event/our-event/image 6.png',
    mimgPath: '/main-event/our-event/m-image 6.png',
    decorPath: '/main-event/our-event/decor 5.png',
    title: ['Wahana', 'Budaya'],
    content: {
      title: 'Wahana Budaya :',
      subtitle: 'The Journey of Indonesian Culture',
      description:
        'Wahana Budaya menampilkan budaya indonesia dengan keterlibatan enam pulau, yaitu Pulau Jawa, Bali dan Nusa Tenggara, Sulawesi, Kalimantan, dan Papua. Pameran interaktif ini memberikan euphoria pengalaman pada pengunjung seolah olah membawa mereka pada daerah tersebut melalui pameran yang disuguhkan. Dengan adanya wahana ini, diharapkan para pengunjung akan, bernostalgia dengan kampung halamannya, dan semakin mencintai budaya negaranya sendiri. Pada wahana ini juga akan terdapat dua mini workshop, yaitu Workshop Gamelan dan Angklung dan Batik Workshop.',
    },
  },
  {
    imgPath: '/main-event/our-event/image 5.png',
    mimgPath: '/main-event/our-event/m-image 5.png',
    decorPath: '/main-event/our-event/decor 6.png',
    title: ['Grand', 'Show 1'],
    content: {
      title: 'Grand Show 1 :',
      subtitle: 'Beyond The Technology',
      description:
        'Grand Show 1 merupakan penyuguhan pertunjukan kolaboratif wahana teknologi, wahana seni, dan wahana gelar karya mahasiswa yang diintegrasikan dengan karya fashion dari beberapa desainer hebat maupun apparel karya mahasiswa yang disuguhkan dalam pertunjukan parade fashion show. Dalam pertunjukkan ini, penonton disuguhkan exhibition yang bergerak.',
    },
  },
  {
    imgPath: '/main-event/our-event/image 4.png',
    mimgPath: '/main-event/our-event/m-image 4.png',
    decorPath: '/main-event/our-event/decor 7.png',
    title: ['Grand', 'Show 2'],
    content: {
      title: 'Grand Show 2 :',
      subtitle: 'Forum Daerah In The Show',
      description:
        'Grand Show 2 merupakan penyuguhan pertunjukan kolaboratif wahana budaya dengan beberapa forum daerah yang akan membawakan pertunjukan tarian adat atau budaya dari tiap tiap pulau besar di Indonesia. Pertunjukkan ini akan sangat kental dengan budaya Indonesia dari sabang hingga merauke.',
    },
  },
];
