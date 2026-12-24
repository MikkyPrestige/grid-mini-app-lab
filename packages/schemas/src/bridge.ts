import type { BridgeMessage } from '@grid-lab/types';
import { z } from 'zod';

const envelope = {
  protocol: z.literal('grid-lab'),
  version: z.literal(1),
  messageId: z.uuid(),
  sessionId: z.uuid(),
};

// Strict objects: messages from untrusted frames may not carry extra fields.
export const bridgeMessageSchema = z.discriminatedUnion('type', [
  z.strictObject({ ...envelope, type: z.literal('preview:ready') }),
  z.strictObject({
    ...envelope,
    type: z.literal('preview:error'),
    payload: z.strictObject({ message: z.string().max(500) }),
  }),
  z.strictObject({ ...envelope, type: z.literal('lab:session-ended') }),
]) satisfies z.ZodType<BridgeMessage>;
