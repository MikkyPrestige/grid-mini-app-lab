import { z } from 'zod';

const envSchema = z.object({
  ENVIRONMENT: z.enum(['development', 'preview', 'production']),
});

export type Config = z.infer<typeof envSchema>;

/** Returns the validated configuration, or logs which variables are wrong. */
export function loadConfig(env: unknown, requestId: string): Config | null {
  const result = envSchema.safeParse(env);
  if (result.success) return result.data;

  // Variable names only: values may be secrets.
  console.error(
    JSON.stringify({
      level: 'error',
      component: 'config',
      errorCode: 'INVALID_CONFIG',
      requestId,
      variables: result.error.issues.map((issue) => issue.path.join('.')),
    }),
  );
  return null;
}
