import {
  type IconType,
  SiInstagram,
  SiLinkedin,
  SiTiktok,
  SiX,
  SiYoutube,
} from '@icons-pack/react-simple-icons';

type EventContentType = {
  name: string;
  href: string;
  color: string;
};

export const eventContents: EventContentType[] = [
  {
    name: 'GIGS',
    href: '/gigs',
    color: 'text-typo-colorful-red',
  },
  {
    name: 'CONVEX',
    href: '/convex',
    color: 'text-typo-colorful-pink',
  },
  {
    name: 'Main Event',
    href: '/main-event',
    color: 'text-typo-colorful-purple',
  },
  {
    name: 'Gala Premiere',
    href: '/gala-premiere',
    color: 'text-typo-colorful-lime-green',
  },
];

type SocialContentType = {
  icon: IconType;
  href: string;
};

export const socialContents: SocialContentType[] = [
  {
    icon: SiX,
    href: 'https://x.com/ITS_EXPO',
  },
  {
    icon: SiInstagram,
    href: 'https://www.instagram.com/its_expo',
  },
  {
    icon: SiYoutube,
    href: 'https://www.youtube.com/@ITSEXPO2023',
  },
  {
    icon: SiLinkedin,
    href: 'https://www.linkedin.com/company/its-expo/',
  },
  {
    icon: SiTiktok,
    href: 'https://www.tiktok.com/@its_expo',
  },
];
