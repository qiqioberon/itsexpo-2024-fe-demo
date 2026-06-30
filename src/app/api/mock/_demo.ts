import { NextResponse } from 'next/server';

import { AdminDetailGIGSType, AdminGIGSColumn } from '@/types/entities/admin';
import { User } from '@/types/entities/user';

export const DEMO_ADMIN_EMAIL = 'admin@demo.local';
export const DEMO_USER_EMAIL = 'user@demo.local';
export const DEMO_ADMIN_TOKEN = 'demo-admin-token';
export const DEMO_USER_TOKEN = 'demo-user-token';

export const createDemoUser = (email: string, role: User['role']): User => ({
  id: role === 'admin' ? 'demo-admin' : 'demo-user',
  username:
    role === 'admin'
      ? 'Demo Admin'
      : email.split('@')[0]?.replace(/[._-]+/g, ' ') || 'Demo User',
  email,
  role,
  events: {
    gigs: true,
  },
});

export const createDemoToken = (email: string, role: User['role']) =>
  role === 'admin'
    ? `${DEMO_ADMIN_TOKEN}:${encodeURIComponent(email)}`
    : `${DEMO_USER_TOKEN}:${encodeURIComponent(email)}`;

const readToken = (request: Request) =>
  request.headers
    .get('authorization')
    ?.replace(/^Bearer\s+/i, '')
    .trim() || '';

const emailFromToken = (token: string, fallback: string) => {
  const [, encodedEmail] = token.split(':');
  if (!encodedEmail) return fallback;

  try {
    return decodeURIComponent(encodedEmail);
  } catch {
    return fallback;
  }
};

export const getDemoUserFromRequest = (request: Request) => {
  const token = readToken(request);

  if (token.startsWith(DEMO_ADMIN_TOKEN)) {
    return createDemoUser(emailFromToken(token, DEMO_ADMIN_EMAIL), 'admin');
  }

  if (token.startsWith(DEMO_USER_TOKEN)) {
    return createDemoUser(emailFromToken(token, DEMO_USER_EMAIL), 'user');
  }

  return null;
};

export const jsonOk = <T>(data: T, message = 'Demo request successful') =>
  NextResponse.json(
    {
      status: true,
      message,
      data,
    },
    { status: 200 },
  );

export const jsonError = (message: string, status = 400) =>
  NextResponse.json(
    {
      status: false,
      message,
      error: message,
    },
    { status },
  );

export const demoGigs: AdminGIGSColumn[] = [
  {
    id: 'gigs-demo-001',
    band_name: 'Neon Harmonics',
    contact_name: 'Alya Pramesti',
    contact_phone: '+62 812-0000-2401',
    registration_date: new Date('2024-04-17T03:15:00.000Z'),
  },
  {
    id: 'gigs-demo-002',
    band_name: 'Campus Frequency',
    contact_name: 'Rafi Mahendra',
    contact_phone: '+62 812-0000-2402',
    registration_date: new Date('2024-04-18T05:20:00.000Z'),
  },
  {
    id: 'gigs-demo-003',
    band_name: 'Paper Lantern Club',
    contact_name: 'Nadya Kirana',
    contact_phone: '+62 812-0000-2403',
    registration_date: new Date('2024-04-19T07:45:00.000Z'),
  },
  {
    id: 'gigs-demo-004',
    band_name: 'Taman Synth',
    contact_name: 'Bima Arkan',
    contact_phone: '+62 812-0000-2404',
    registration_date: new Date('2024-04-20T09:10:00.000Z'),
  },
  {
    id: 'gigs-demo-005',
    band_name: 'Velvet Calculus',
    contact_name: 'Sasha Indri',
    contact_phone: '+62 812-0000-2405',
    registration_date: new Date('2024-04-21T02:35:00.000Z'),
  },
  {
    id: 'gigs-demo-006',
    band_name: 'Blue Orbit Ensemble',
    contact_name: 'Damar Wicaksono',
    contact_phone: '+62 812-0000-2406',
    registration_date: new Date('2024-04-22T04:50:00.000Z'),
  },
];

const ktmImages = [
  'admin/gigs/plastic.png',
  'admin/gigs/ellipse.png',
  'detail-admin/plastic.png',
  'detail-admin/ellipse.png',
];

export const demoGigDetails: Record<string, AdminDetailGIGSType> =
  demoGigs.reduce<Record<string, AdminDetailGIGSType>>((acc, gig, index) => {
    acc[gig.id] = {
      id: gig.id,
      band_name: gig.band_name,
      contact_name: gig.contact_name,
      contact_phone: gig.contact_phone,
      band_picture:
        index % 2 === 0
          ? 'convex/livepainting/live-painting.jpg'
          : 'main-event/content/main-event.jpg',
      email: `gigs-demo-${String(index + 1).padStart(2, '0')}@demo.local`,
      leader: {
        fullname: gig.contact_name,
        nrp: `50272410${index + 1}`,
        departemen: 'Synthetic Engineering',
        position: 'Leader',
        ktm: ktmImages[index % ktmImages.length],
      },
      members: [
        {
          fullname: `Demo Member ${index + 1}A`,
          nrp: `50272420${index + 1}`,
          departemen: 'Synthetic Design',
          position: 'Vocal',
          ktm: ktmImages[(index + 1) % ktmImages.length],
        },
        {
          fullname: `Demo Member ${index + 1}B`,
          nrp: `50272430${index + 1}`,
          departemen: 'Synthetic Computing',
          position: 'Instrument',
          ktm: ktmImages[(index + 2) % ktmImages.length],
        },
      ],
    };

    return acc;
  }, {});
