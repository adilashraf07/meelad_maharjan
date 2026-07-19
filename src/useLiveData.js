import { useEffect, useState, useCallback } from 'react';
import { REFRESH_INTERVAL_MS } from './config';

/**
 * Fetches `fetcher()` on mount, on every dependency change, and on an
 * interval. Returns { data, loading, error, reload }.
 * `loading` is only true on the very first load — background refreshes
 * update data silently so the screen doesn't flicker.
 */
export function useLiveData(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (isBackground) => {
    if (isBackground) setRefreshing(true);
    try {
      const result = await fetcher();
      setData(result);
      setError(null);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      if (!isBackground) setLoading(false);
      setRefreshing(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    setLoading(true);
    load(false);
    const interval = setInterval(() => load(true), REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return {
    data,
    loading,
    error,
    lastUpdated,
    refreshing,
    reload: () => load(true),
  };
}
