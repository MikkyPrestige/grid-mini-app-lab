import { afterEach, describe, expect, it, vi } from 'vitest';
import worker from './index';

const env = { ENVIRONMENT: 'development' };

function call(path: string, method = 'GET', bindings: unknown = env) {
  return worker.fetch(new Request(`http://lab.test${path}`, { method }), bindings);
}

afterEach(() => vi.restoreAllMocks());

describe('Worker', () => {
  it('reports health', async () => {
    const response = call('/api/v1/health');
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ ok: true, data: { status: 'healthy' } });
  });

  it.each([
    ['/api/v1/health', 'POST', 405],
    ['/api/v1/unknown', 'GET', 404],
  ])('answers %s %s with %i', (path, method, status) => {
    expect(call(path, method).status).toBe(status);
  });

  it('fails clearly when configuration is invalid', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const response = call('/api/v1/health', 'GET', { ENVIRONMENT: 'secret-value' });
    expect(response.status).toBe(500);
    expect(await response.json()).toMatchObject({ error: { code: 'INVALID_CONFIG' } });
    expect(log).toHaveBeenCalledWith(expect.stringContaining('ENVIRONMENT'));
    expect(log).not.toHaveBeenCalledWith(expect.stringContaining('secret-value'));
  });
});
