import { useEffect, useState } from 'react';

/**
 * Small header control showing when data last refreshed, with a tap
 * target to force an immediate refresh. Gives organizers/judges
 * confidence the numbers on screen are current during a live event.
 */
export default function LiveStatus({ lastUpdated, refreshing, onRefresh }) {
  const [, forceTick] = useState(0);

  // Re-render every 10s so the relative time ("Updated 12s ago") stays fresh.
  useEffect(() => {
    const id = setInterval(() => forceTick((n) => n + 1), 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <button
      onClick={onRefresh}
      className="flex items-center gap-1.5 shrink-0 pl-2 pr-2.5 py-1.5 rounded-tag border border-ink-line bg-ink-surface active:scale-95 transition-transform"
      aria-label="Refresh data"
    >
      <span className="relative flex h-2 w-2">
        {!refreshing && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-gold opacity-60 animate-ping" />
        )}
        <span className={`relative inline-flex rounded-full h-2 w-2 ${refreshing ? 'bg-muted' : 'bg-gold'}`} />
      </span>
      <span className="text-[11px] text-muted font-medium tabular-nums">
        {refreshing ? 'Updating…' : relativeTime(lastUpdated)}
      </span>
    </button>
  );
}

function relativeTime(date) {
  if (!date) return 'Loading…';
  const seconds = Math.max(0, Math.round((Date.now() - date.getTime()) / 1000));
  if (seconds < 5) return 'Updated now';
  if (seconds < 60) return `Updated ${seconds}s ago`;
  const minutes = Math.round(seconds / 60);
  return `Updated ${minutes}m ago`;
}
