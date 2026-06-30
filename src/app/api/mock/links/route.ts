import { LinkShortenerRequest } from '@/types/entities/link-shortener';

import { jsonOk } from '../_demo';

export async function POST(request: Request) {
  const body = (await request
    .json()
    .catch(() => ({}))) as Partial<LinkShortenerRequest>;
  const slug = body.slug?.trim() || 'demo-link';
  const redirect = body.redirect?.trim() || 'https://www.its-expo.id/';

  return jsonOk(
    {
      id: `demo-${slug}`,
      slug,
      redirect,
    },
    'Demo short link created. No persistent link was stored.',
  );
}
