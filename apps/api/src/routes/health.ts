import type { HealthStatus } from '@grid-lab/types';
import { ok } from '../utils/response';

export function health(requestId: string): Response {
  const data: HealthStatus = { status: 'healthy' };
  return ok(data, requestId);
}
