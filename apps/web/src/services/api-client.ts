import { apiResponseSchema } from '@grid-lab/schemas';
import type { ApiResponse } from '@grid-lab/types';
import type { z } from 'zod';

/** Calls the Lab API and validates the response. Rejects on network or contract errors. */
export async function requestApi<T>(
  path: `/api/${string}`,
  data: z.ZodType<T>,
  init?: RequestInit,
): Promise<ApiResponse<T>> {
  const response = await fetch(path, init);
  return apiResponseSchema(data).parse(await response.json());
}
