import { describe, expect, it } from 'vitest';
import { apiResponseSchema, healthStatusSchema } from './api';
import { bridgeMessageSchema } from './bridge';

const id = '3f2b8c1e-9a4d-4e7b-8c2a-1d5f6a7b8c9d';
const ready = {
  protocol: 'grid-lab',
  version: 1,
  messageId: id,
  sessionId: id,
  type: 'preview:ready',
};

describe('bridgeMessageSchema', () => {
  it('accepts a valid message', () => {
    expect(bridgeMessageSchema.safeParse(ready).success).toBe(true);
  });

  it.each([
    ['an unknown type', { ...ready, type: 'lab:run-code' }],
    ['another protocol version', { ...ready, version: 2 }],
    ['an extra field', { ...ready, extra: true }],
    ['a missing session', { ...ready, sessionId: undefined }],
    [
      'an oversized error',
      { ...ready, type: 'preview:error', payload: { message: 'x'.repeat(501) } },
    ],
    ['a non-object', 'preview:ready'],
  ])('rejects %s', (_, message) => {
    expect(bridgeMessageSchema.safeParse(message).success).toBe(false);
  });
});

describe('apiResponseSchema', () => {
  const schema = apiResponseSchema(healthStatusSchema);

  it('accepts success and failure envelopes', () => {
    const success = { ok: true, data: { status: 'healthy' }, requestId: 'a' };
    const failure = { ok: false, error: { code: 'NOT_FOUND', message: 'No' }, requestId: 'b' };
    expect(schema.safeParse(success).success).toBe(true);
    expect(schema.safeParse(failure).success).toBe(true);
  });

  it('rejects a success envelope with the wrong data', () => {
    expect(schema.safeParse({ ok: true, data: {}, requestId: 'a' }).success).toBe(false);
  });
});
