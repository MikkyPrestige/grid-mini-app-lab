import { health } from './routes/health';
import { fail } from './utils/response';

export default {
  fetch(request: Request): Response {
    const requestId = crypto.randomUUID();
    const { pathname } = new URL(request.url);

    if (pathname === '/api/v1/health') {
      if (request.method !== 'GET') {
        return fail(405, 'METHOD_NOT_ALLOWED', 'Method not allowed.', requestId, { Allow: 'GET' });
      }
      return health(requestId);
    }

    return fail(404, 'NOT_FOUND', 'Resource not found.', requestId);
  },
};
