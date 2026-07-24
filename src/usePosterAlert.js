import { useCallback, useEffect, useState } from 'react';
import { api } from './api';

const SEEN_KEY = 'meelad:lastSeenPosterTime';

const getNewestPosterTime = (posters) => {
  if (!Array.isArray(posters) || posters.length === 0) return 0;
  return Math.max(
    ...posters.map((p) => new Date(p.Date || p.Timestamp || 0).getTime() || 0),
  );
};

/** Polls posters in the background and flags whether any are newer than
 * the last time the person opened the Posters tab. */
export function usePosterAlert() {
  const [hasNew, setHasNew] = useState(false);
  const [latestTime, setLatestTime] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const check = async () => {
      try {
        const posters = await api.posters();
        if (cancelled || !Array.isArray(posters) || posters.length === 0) return;
        const newest = getNewestPosterTime(posters);
        setLatestTime(newest);
        const lastSeen = Number(localStorage.getItem(SEEN_KEY) || 0);
        setHasNew(newest > lastSeen);
      } catch {
        // Posters endpoint may not exist yet — fail quietly, no badge.
      }
    };
    check();
    const interval = setInterval(check, 30000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const markSeen = useCallback(
    (posters = []) => {
      const newest = posters.length ? getNewestPosterTime(posters) : latestTime;
      if (!newest) return;
      localStorage.setItem(SEEN_KEY, String(newest));
      setLatestTime(newest);
      setHasNew(false);
    },
    [latestTime],
  );

  return { hasNew, markSeen };
}
