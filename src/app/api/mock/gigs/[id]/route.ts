import { demoGigDetails, jsonError, jsonOk } from '../../_demo';

export async function GET(
  _request: Request,
  { params }: { params: { id: string } },
) {
  const gig = demoGigDetails[params.id];

  if (!gig) {
    return jsonError('Demo GIGS registration not found', 404);
  }

  return jsonOk(gig, 'Demo GIGS registration loaded');
}
