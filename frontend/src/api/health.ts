export interface HealthResponse {
  status: string;
  db: boolean;
}

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

export async function fetchHealth(): Promise<HealthResponse> {
  const res = await fetch(`${API_URL}/health`);
  if (!res.ok) {
    throw new Error(`Health request failed with status ${res.status}`);
  }
  return (await res.json()) as HealthResponse;
}
