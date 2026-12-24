/**
 * Optional Lab-to-mini-app messages for preview diagnostics.
 * Provider traffic is not defined here: it uses @lukso/up-provider (ADR-0001).
 */
interface BridgeEnvelope {
  protocol: 'grid-lab';
  version: 1;
  messageId: string;
  sessionId: string;
}

export type BridgeMessage =
  | (BridgeEnvelope & { type: 'preview:ready' })
  | (BridgeEnvelope & { type: 'preview:error'; payload: { message: string } })
  | (BridgeEnvelope & { type: 'lab:session-ended' });
