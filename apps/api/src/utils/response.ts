import type { ApiErrorCode, ApiFailure, ApiSuccess } from '@grid-lab/types';

function json(
  body: ApiSuccess<unknown> | ApiFailure,
  status: number,
  headers?: Record<string, string>,
): Response {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
  });
}

export function ok(data: unknown, requestId: string): Response {
  return json({ ok: true, data, requestId }, 200);
}

export function fail(
  status: number,
  code: ApiErrorCode,
  message: string,
  requestId: string,
  headers?: Record<string, string>,
): Response {
  return json({ ok: false, error: { code, message }, requestId }, status, headers);
}
