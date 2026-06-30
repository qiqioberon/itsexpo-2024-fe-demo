import { NextResponse } from 'next/server';

import { RecipeTags } from '@/app/api/data/tags';

export async function GET() {
  const tags = RecipeTags.sort();

  return NextResponse.json(
    { status: true, message: 'Succesfully get recipe tags', data: tags },
    {
      status: 202,
    },
  );
}
