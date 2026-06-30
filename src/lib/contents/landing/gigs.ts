type TimelineGIGSType = {
  date: string;
  desc: string;
  iconSrc: string;
  index: number; // need index to position the icon
};

export const TimelineGIGS: TimelineGIGSType[] = [
  {
    index: 1,
    date: '17-31 Agustus',
    desc: 'Registrasi Peserta Band GIGS',
    iconSrc: '/gigs/tl-1.png',
  },
  {
    index: 2,
    date: '5 September',
    desc: 'Pengumuman 10 Pendaftar Band (Lolos Berkas)',
    iconSrc: '/gigs/tl-2.png',
  },
  {
    index: 3,
    date: '7 September',
    desc: 'Technical Meeting 1 GIGS (Online)',
    iconSrc: '/gigs/tl-3.png',
  },
  {
    index: 4,
    date: '14 September',
    desc: 'D - Days GIGS',
    iconSrc: '/gigs/tl-4.png',
  },
  {
    index: 5,
    date: '18 September',
    desc: 'Pengumuman 5 Band Terbaik',
    iconSrc: '/gigs/tl-5.png',
  },
  {
    index: 6,
    date: '27 September',
    desc: 'Technical Meeting 2 GIGS (Online)',
    iconSrc: '/gigs/tl-6.png',
  },
];
