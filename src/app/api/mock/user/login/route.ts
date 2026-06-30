import { createDemoToken, createDemoUser, DEMO_ADMIN_EMAIL } from '../../_demo';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const email =
    typeof body.email === 'string' && body.email.trim()
      ? body.email.trim().toLowerCase()
      : 'user@demo.local';
  const role = email === DEMO_ADMIN_EMAIL ? 'admin' : 'user';

  return Response.json(
    {
      status: true,
      message: 'Demo login successful',
      data: {
        role,
        token: createDemoToken(email, role),
      },
      user: createDemoUser(email, role),
    },
    { status: 200 },
  );
}
