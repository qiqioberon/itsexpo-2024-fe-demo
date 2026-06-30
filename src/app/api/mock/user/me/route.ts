import { getDemoUserFromRequest, jsonError, jsonOk } from '../../_demo';

export async function GET(request: Request) {
  const user = getDemoUserFromRequest(request);

  if (!user) {
    return jsonError('Demo session is missing or expired', 401);
  }

  return jsonOk(user, 'Demo user loaded');
}
