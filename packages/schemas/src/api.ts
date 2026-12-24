import type { ApiFailure, ApiResponse, HealthStatus } from '@grid-lab/types';
import { z } from 'zod';

export const apiFailureSchema = z.object({
  ok: z.literal(false),
  error: z.object({
    code: z.enum(['NOT_FOUND', 'METHOD_NOT_ALLOWED', 'INVALID_CONFIG']),
    message: z.string(),
  }),
  requestId: z.string(),
}) satisfies z.ZodType<ApiFailure>;

export function apiResponseSchema<T>(data: z.ZodType<T>): z.ZodType<ApiResponse<T>> {
  const success = z.object({ ok: z.literal(true), data, requestId: z.string() });
  // Zod cannot express the generic `data` property precisely, hence the assertion.
  return z.union([success, apiFailureSchema]) as z.ZodType<ApiResponse<T>>;
}

export const healthStatusSchema = z.object({
  status: z.literal('healthy'),
}) satisfies z.ZodType<HealthStatus>;
