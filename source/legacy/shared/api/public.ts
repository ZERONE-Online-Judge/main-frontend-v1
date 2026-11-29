import { toApiError } from './errors';
import { protectFrontendWrite } from '@/shared/lib/frontendUpdateSafety';

export async function publicRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const release = protectFrontendWrite(init);
  try {
    const response = await fetch(`/api/public/${path}`, {
      credentials: 'omit',
      ...init,
      headers: { Accept: 'application/json', ...init?.headers },
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok || payload?.data === undefined) throw toApiError(response, payload);
    return payload.data;
  } finally {
    release();
  }
}
