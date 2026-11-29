import { useCallback, useEffect, useState } from 'react';
import useDocumentVisibility from '@/shared/hooks/useDocumentVisibility';

export function usePublicFeed(path, itemKey) {
  const visible = useDocumentVisibility();
  const [state, setState] = useState({ isPending: true, isFetching: true });
  const [retry, setRetry] = useState(0);
  const refetch = useCallback(() => setRetry((attempt) => attempt + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    let fetching = false;

    async function load() {
      if (fetching) return;
      fetching = true;
      setState((previous) => ({ ...previous, isFetching: true }));
      try {
        const reply = await fetch(path, { signal: controller.signal, credentials: 'omit' });
        if (!reply.ok) throw new Error('Public feed unavailable');
        const { data } = await reply.json();
        const items = itemKey && !Array.isArray(data) ? data?.[itemKey] : data;
        if (!Array.isArray(items)) throw new Error('Invalid feed');
        setState({ data: items, isPending: false, isFetching: false });
      } catch (error) {
        if (error.name !== 'AbortError') {
          setState((previous) => ({ ...previous, isError: true, isPending: false, isFetching: false }));
        }
      } finally {
        fetching = false;
      }
    }

    void load();
    const timer = visible ? window.setInterval(load, 15_000) : undefined;
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [path, itemKey, retry, visible]);

  return { ...state, refetch };
}
