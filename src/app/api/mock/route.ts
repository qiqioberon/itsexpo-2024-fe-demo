import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json(
    { status: true, message: 'Server is running!', data: null },
    {
      status: 200,
    },
  );
}
