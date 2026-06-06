import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';

// Mock the prisma module so the smoke test runs without a real Postgres.
vi.mock('@/lib/prisma', () => ({
  prisma: { $queryRaw: vi.fn(), $disconnect: vi.fn() },
  isDatabaseHealthy: vi.fn(),
}));

import { createApp } from '@/app';
import { isDatabaseHealthy } from '@/lib/prisma';

const mockedIsDatabaseHealthy = vi.mocked(isDatabaseHealthy);

describe('GET /health', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns status ok and db true when the database is reachable', async () => {
    mockedIsDatabaseHealthy.mockResolvedValue(true);

    const res = await request(createApp()).get('/health');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', db: true });
  });

  it('returns db false when the database is unreachable', async () => {
    mockedIsDatabaseHealthy.mockResolvedValue(false);

    const res = await request(createApp()).get('/health');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', db: false });
  });
});
