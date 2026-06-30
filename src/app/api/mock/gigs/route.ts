import { NextResponse } from 'next/server';

import { demoGigs } from '../_demo';

type GigSortKey = keyof (typeof demoGigs)[number];

const compareValues = (
  first: string | Date,
  second: string | Date,
  order: string,
) => {
  const firstValue = first instanceof Date ? first.getTime() : first;
  const secondValue = second instanceof Date ? second.getTime() : second;

  if (firstValue === secondValue) return 0;

  const result = firstValue > secondValue ? 1 : -1;
  return order === 'desc' ? result * -1 : result;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const pageSize = Number(searchParams.get('per_page') || 5);
  const pageNumber = Number(searchParams.get('page') || 1);
  const sort = searchParams.get('sort') as GigSortKey | null;
  const order = searchParams.get('order') || 'asc';
  const search = (searchParams.get('search') || '').toLowerCase();

  let data = [...demoGigs];

  if (search) {
    data = data.filter((gig) =>
      [gig.band_name, gig.contact_name, gig.contact_phone]
        .join(' ')
        .toLowerCase()
        .includes(search),
    );
  }

  if (sort && sort in data[0]) {
    data.sort((a, b) => compareValues(a[sort], b[sort], order));
  }

  const count = data.length;
  const maxPage = Math.max(1, Math.ceil(count / pageSize));
  const paginatedData = data.slice(
    (pageNumber - 1) * pageSize,
    pageNumber * pageSize,
  );

  return NextResponse.json(
    {
      status: true,
      message: 'Demo GIGS registrations loaded',
      data: paginatedData,
      meta: {
        page: pageNumber,
        max_page: maxPage,
        per_page: pageSize,
        count,
      },
    },
    { status: 200 },
  );
}

export async function POST() {
  return NextResponse.json(
    {
      status: true,
      message: 'Demo GIGS registration accepted. No real data was submitted.',
      data: {
        success: true,
        message: 'Demo GIGS registration accepted',
      },
    },
    { status: 200 },
  );
}
