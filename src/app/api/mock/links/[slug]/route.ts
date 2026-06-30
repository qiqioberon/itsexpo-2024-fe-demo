import { jsonOk } from '../../_demo';

export async function GET(
  _request: Request,
  { params }: { params: { slug: string } },
) {
  return jsonOk(
    {
      id: `demo-${params.slug}`,
      slug: params.slug,
      redirect: 'https://www.its-expo.id/',
    },
    'Demo short link loaded',
  );
}
