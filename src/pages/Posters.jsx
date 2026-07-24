import { useEffect, useState } from 'react';
import { api } from '../api';
import { useLiveData } from '../useLiveData';
import { toDirectImageUrl } from '../utils';
import { usePosterAlert } from '../usePosterAlert';
import Screen from '../components/Screen';
import LiveStatus from '../components/LiveStatus';
import { LoadingState, ErrorState, EmptyState } from '../components/States';

export default function Posters() {
  const { data, loading, error, reload, lastUpdated, refreshing } = useLiveData(() => api.posters(), [], 'posters');
  const { markSeen } = usePosterAlert();
  const [openPoster, setOpenPoster] = useState(null);

  const posters = (data || [])
    .filter((p) => String(p.Published || 'Yes').toLowerCase() !== 'no')
    .slice()
    .sort((a, b) => new Date(b.Date || 0) - new Date(a.Date || 0));

  useEffect(() => {
    if (posters.length > 0) {
      markSeen(posters);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [posters]);

  return (
    <Screen
      title="Posters"
      subtitle="Announcements as they're released"
      actions={<LiveStatus lastUpdated={lastUpdated} refreshing={refreshing} onRefresh={reload} />}
    >
      {loading ? (
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-tag overflow-hidden border border-ink-line bg-ink-surface aspect-[3/4] animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : posters.length === 0 ? (
        <EmptyState message="Nothing posted yet — announcements and result graphics will appear here the moment they're released." />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {posters.map((p, i) => (
            <button
              key={`${p.Title}-${i}`}
              onClick={() => setOpenPoster(p)}
              className="group relative rounded-tag overflow-hidden border border-ink-line bg-ink-surface aspect-[3/4] text-left active:scale-95 transition-transform"
            >
              <img
                src={toDirectImageUrl(p.ImageURL)}
                alt={p.Title || 'Event poster'}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 via-ink/50 to-transparent p-2.5 pt-6">
                {isRecent(p.Date) && (
                  <span className="inline-block mb-1 text-[9px] font-semibold uppercase tracking-wide text-ink bg-lantern px-1.5 py-0.5 rounded-tag">
                    New
                  </span>
                )}
                <div className="text-xs font-medium text-paper leading-snug line-clamp-2">{p.Title}</div>
              </div>
            </button>
          ))}
        </div>
      )}

      {openPoster && (
        <div
          className="fixed inset-0 z-30 bg-ink/95 backdrop-blur-sm flex flex-col p-5"
          onClick={() => setOpenPoster(null)}
        >
          <div className="max-w-md w-full mx-auto flex-1 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-3 shrink-0">
              <div className="min-w-0">
                <div className="font-display font-bold text-lg truncate pr-3">{openPoster.Title}</div>
                {openPoster.Date && (
                  <div className="text-muted text-xs">{new Date(openPoster.Date).toLocaleString()}</div>
                )}
              </div>
              <button
                onClick={() => setOpenPoster(null)}
                className="shrink-0 w-8 h-8 rounded-full bg-ink-surface2 flex items-center justify-center text-paper active:scale-90 transition-transform"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <img
              src={toDirectImageUrl(openPoster.ImageURL)}
              alt={openPoster.Title || 'Event poster'}
              className="flex-1 w-full min-h-0 object-contain rounded-tag"
              onClick={(e) => e.stopPropagation()}
            />
            {openPoster.Caption && (
              <p className="text-muted text-sm mt-3 shrink-0">{openPoster.Caption}</p>
            )}
            <a
              href={toDirectImageUrl(openPoster.ImageURL)}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="mt-4 shrink-0 text-center bg-gold text-ink font-medium text-sm py-2.5 rounded-tag active:scale-95 transition-transform"
            >
              Open full size
            </a>
          </div>
        </div>
      )}
    </Screen>
  );
}

function isRecent(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr).getTime();
  if (!d) return false;
  return Date.now() - d < 24 * 60 * 60 * 1000;
}
