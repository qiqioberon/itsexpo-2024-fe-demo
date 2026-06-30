import { createDemoUser, DEMO_USER_EMAIL, jsonOk } from '../_demo';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const email =
    typeof body.email === 'string' && body.email.trim()
      ? body.email.trim().toLowerCase()
      : DEMO_USER_EMAIL;

  return jsonOk(
    createDemoUser(email, 'user'),
    'Demo registration accepted. No real account was created.',
  );
}
