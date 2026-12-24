import { ok } from '../utils/response';

export function health(requestId: string): Response {
  return ok({ status: 'healthy' }, requestId);
}
