'use client';
import 'yet-another-react-lightbox/styles.css';

import {
  CircleChevronLeft,
  CircleChevronRight,
  IdCard,
  Mail,
  MoveLeft,
  Phone,
  UserRound,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import * as React from 'react';
import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';

import { useGetTeamGigsData } from '@/app/admin/gigs/[id]/hooks/query';
import Button from '@/components/buttons/Button';
import withAuth from '@/components/hoc/withAuth';
import LoadingPage from '@/components/Loading';
import NextImage from '@/components/NextImage';
import Typography from '@/components/Typography';
import Layout from '@/layouts/Layout';
import { cn } from '@/lib/utils';
import { MemberGIGSDetail } from '@/types/entities/admin';

import { getBaseImageURL } from './helper';

export default withAuth(DetailGigsAdmin, ['admin']);
function DetailGigsAdmin({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { teamData, isLoading } = useGetTeamGigsData(params.id);

  const teamMembers: MemberGIGSDetail[] = [
    {
      fullname: teamData?.data.leader.fullname ?? '',
      departemen: teamData?.data.leader.departemen ?? '',
      nrp: teamData?.data.leader.nrp ?? '',
      position: teamData?.data.leader.position ?? '',
      ktm: teamData?.data.leader.ktm ?? '',
    },
    ...(teamData?.data.members ?? []).map((member) => ({
      fullname: member.fullname ?? '',
      departemen: member.departemen ?? '',
      nrp: member.nrp ?? '',
      position: member.position ?? '',
      ktm: member.ktm ?? '',
    })),
  ];

  const zoomRef = React.useRef(null);
  const [isOpen, setIsOpen] = useState<string>('');
  const [isHiddenDivVisible, setIsHiddenDivVisible] = useState(true);

  const toggleHiddenDiv = () => {
    setIsHiddenDivVisible(!isHiddenDivVisible);
  };

  if (!params.id || isLoading) {
    return <LoadingPage />;
  }

  return (
    <Layout withNavbar>
      <main className='relative m-0 flex min-h-screen w-full flex-col bg-gradient-to-b from-[#F0F4CE] to-[#D8ECF0] p-0'>
        <div className='z-40 mx-auto my-8 flex w-[90%] flex-col gap-4'>
          <Button
            variant='danger'
            size='medium'
            className='relative w-full py-2'
            leftIcon={MoveLeft}
            onClick={() => router.back()}
          >
            Kembali
          </Button>
          <div className='relative flex h-full w-full flex-row gap-4'>
            <div className='flex h-full w-full flex-col items-center rounded-[30px] border-[3px] border-gray-200 bg-white lg:w-[30%]'>
              {isHiddenDivVisible ? (
                <TeamName
                  bandName={teamData?.data.band_name ?? ''}
                  bandPicture={teamData?.data.band_picture ?? ''}
                  contactPhone={teamData?.data.contact_phone ?? ''}
                  email={teamData?.data.email ?? ''}
                  members={
                    teamMembers.map((member) => member?.fullname ?? '') ?? []
                  }
                  onClick={toggleHiddenDiv}
                />
              ) : (
                <>
                  <TeamName
                    bandName={teamData?.data.band_name ?? ''}
                    bandPicture={teamData?.data.band_picture ?? ''}
                    contactPhone={teamData?.data.contact_phone ?? ''}
                    email={teamData?.data.email ?? ''}
                    members={
                      teamMembers.map((member) => member?.fullname ?? '') ?? []
                    }
                    onClick={toggleHiddenDiv}
                    className='max-lg:hidden'
                  />
                  <DataTeam
                    members={teamMembers}
                    isOpen={isOpen}
                    setIsOpen={setIsOpen}
                    zoomRef={zoomRef}
                    onClick={toggleHiddenDiv}
                    className='lg:hidden'
                  />
                </>
              )}
            </div>
            <div className='hidden h-full justify-center rounded-[30px] border-[3px] border-gray-200 bg-white lg:flex lg:w-[70%]'>
              <DataTeam
                members={teamMembers}
                isOpen={isOpen}
                setIsOpen={setIsOpen}
                withLightBox
                zoomRef={zoomRef}
                onClick={toggleHiddenDiv}
              />
            </div>
          </div>
        </div>
        <NextImage
          src='/detail-admin/leftcloud.png'
          width={764}
          height={525}
          alt='Left Cloud'
          className='absolute left-0 w-[15%]'
        />
        <NextImage
          src='/detail-admin/rightcloud.png'
          width={487}
          height={323}
          alt='Right Cloud'
          className='absolute right-0 z-10'
        />
        <NextImage
          src='/detail-admin/ellipse.png'
          width={1495}
          height={956}
          alt='Ellipse'
          className='absolute bottom-0 right-0'
        />
        <NextImage
          src='/detail-admin/plastic.png'
          width={1440}
          height={941}
          alt='Plastic'
          className='absolute bottom-0 right-0 h-full w-full'
          imgClassName='w-full h-full'
          priority
        />
      </main>
    </Layout>
  );
}

type teamNameProps = {
  bandName: string;
  bandPicture: string;
  contactPhone: string;
  email: string;
  members: string[];
  onClick?: () => void;
  className?: string;
};

function TeamName({
  bandName,
  bandPicture,
  contactPhone,
  email,
  members,
  onClick,
  className,
}: teamNameProps) {
  return (
    <div
      className={cn('m-8 flex w-[85%] flex-col items-center gap-4', className)}
    >
      <div className='flex w-full justify-center rounded-2xl'>
        <NextImage
          src={getBaseImageURL + bandPicture}
          width={352}
          height={200}
          alt='Contoh'
          className='rounded-[30px]'
          serverStaticImg
        />
      </div>
      <Typography variant='h3' weight='bold' className='text-[28px]'>
        {bandName}
      </Typography>
      <div className='flex w-full flex-col gap-4'>
        <div className='flex flex-row items-center gap-4 rounded-2xl bg-light-blue-300 p-4'>
          <div className='rounded-full bg-black bg-opacity-10 p-4'>
            <Phone size='20px' />
          </div>
          <div className='truncate'>
            <Typography variant='l1' weight='bold' className='text-lg'>
              Kontak
            </Typography>
            <Typography variant='l2' weight='regular' className='text-base'>
              {contactPhone}
            </Typography>
          </div>
        </div>
        <div className='flex flex-row items-center gap-4 truncate rounded-2xl bg-light-blue-300 p-4'>
          <div className='rounded-full bg-black bg-opacity-10 p-4'>
            <Mail size='20px' />
          </div>
          <div className='truncate'>
            <Typography variant='l1' weight='bold' className='text-lg'>
              Email
            </Typography>
            <Typography
              variant='l2'
              weight='regular'
              className='truncate text-wrap text-base'
            >
              {email}
            </Typography>
          </div>
        </div>
        <div className='flex flex-row items-start gap-4 rounded-2xl bg-light-blue-300 p-4'>
          <div className='rounded-full bg-black bg-opacity-10 p-4'>
            <UserRound size='20px' />
          </div>

          <div className='w-full flex-col justify-center truncate'>
            <Typography
              variant='l1'
              weight='bold'
              className='flex w-full flex-row justify-between text-lg'
            >
              Tim
              <CircleChevronRight
                size='30px'
                onClick={onClick}
                className='lg:hidden'
              />
            </Typography>
            {members.map((member, index) => (
              <Typography
                variant='l2'
                weight='regular'
                key={index}
                className='text-base'
              >
                {index + 1}.{member}
              </Typography>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

type dataTeamProps = {
  zoomRef: React.MutableRefObject<null>;
  members: MemberGIGSDetail[];
  isOpen: string;
  setIsOpen: React.Dispatch<React.SetStateAction<string>>;
  withLightBox?: boolean;
  onClick?: () => void;
  className?: string;
};

function DataTeam({
  members,
  isOpen,
  setIsOpen,
  zoomRef,
  withLightBox = false,
  onClick,
  className,
}: dataTeamProps) {
  return (
    <div
      className={cn(
        'm-8 flex h-full w-[90%] flex-col items-center gap-4',
        className,
      )}
    >
      <div className='relative flex w-full flex-row items-center'>
        <CircleChevronLeft
          size='30px'
          onClick={onClick}
          className='absolute left-0 lg:hidden'
        />
        <Typography
          variant='h2'
          weight='bold'
          className='w-full text-center text-xl'
        >
          Data Tim
        </Typography>
      </div>
      <div className='flex max-h-[80%] w-full flex-col gap-2 overflow-y-scroll lg:max-h-[670px]'>
        {members.map((member, index) => (
          <div
            key={member.nrp}
            className='flex w-full flex-row items-start gap-4 rounded-2xl bg-light-blue-300 p-4'
          >
            <div className='hidden rounded-full bg-black bg-opacity-10 p-4 py-2 lg:block'>
              <Typography variant='l1' weight='bold'>
                {index + 1}
              </Typography>
            </div>
            <div className='flex w-full flex-col justify-center gap-3'>
              <div className='flex w-full flex-row items-center justify-between'>
                <Typography variant='l1' weight='bold'>
                  {member.fullname}
                </Typography>
                {withLightBox && (
                  <Lightbox
                    open={isOpen === member.ktm}
                    close={() => setIsOpen('')}
                    slides={[
                      {
                        src: getBaseImageURL + member.ktm,

                        alt: member.fullname,
                      },
                    ]}
                    render={{
                      buttonPrev: () => null,

                      buttonNext: () => null,
                    }}
                    plugins={[Zoom]}
                    zoom={{ ref: zoomRef }}
                    animation={{ zoom: 500 }}
                  />
                )}
                <Button
                  className='flex flex-none flex-row gap-1 bg-light-blue-900 max-md:p-2'
                  variant='outlined'
                  onClick={() => setIsOpen(member.ktm)}
                >
                  <IdCard size='23px' color='white' />
                  <Typography variant='l1' weight='bold' className='text-white'>
                    KTM
                  </Typography>
                </Button>
              </div>
              <div className='flex flex-col gap-[5px] lg:flex-row'>
                <div className='flex w-full flex-col justify-start rounded-xl bg-light-blue-700 px-[10px] py-[15px] lg:w-1/3'>
                  <Typography className='text-white' variant='l2' weight='bold'>
                    Departemen
                  </Typography>
                  <Typography
                    variant='l3'
                    weight='regular'
                    className='text-white'
                  >
                    {member.departemen}
                  </Typography>
                </div>
                <div className='flex w-full flex-col justify-start rounded-xl bg-light-blue-700 px-[10px] py-[15px] lg:w-1/3'>
                  <Typography className='text-white' variant='l2' weight='bold'>
                    NRP
                  </Typography>
                  <Typography
                    variant='l3'
                    weight='regular'
                    className='text-white'
                  >
                    {member.nrp}
                  </Typography>
                </div>
                <div className='flex w-full flex-col justify-start rounded-xl bg-light-blue-700 px-[10px] py-[15px] lg:w-1/3'>
                  <Typography className='text-white' variant='l2' weight='bold'>
                    Posisi
                  </Typography>
                  <Typography
                    variant='l3'
                    weight='regular'
                    className='text-white'
                  >
                    {member.position}
                  </Typography>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
