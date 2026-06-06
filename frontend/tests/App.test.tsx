import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import App from '@/App';

describe('App', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders "Backend: OK" and "DB: OK" when the health check succeeds', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ status: 'ok', db: true }),
      }),
    );

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Backend: OK')).toBeInTheDocument();
      expect(screen.getByText('DB: OK')).toBeInTheDocument();
    });
  });
});
