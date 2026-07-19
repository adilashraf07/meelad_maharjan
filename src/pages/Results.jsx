import { useMemo, useState } from 'react';
import { api } from '../api';
import { useLiveData } from '../useLiveData';
import Screen from '../components/Screen';
import ChestBadge from '../components/ChestBadge';
import RankPill from '../components/RankPill';
import LiveStatus from '../components/LiveStatus';
import SearchIcon from '../components/SearchIcon';
import { LoadingState, ErrorState, EmptyState } from '../components/States';

export default function Results() {
  const [query, setQuery] = useState('');
  const { data, loading, error, reload, lastUpdated, refreshing } = useLiveData(() => api.results(), []);

  const grouped = useMemo(() => {
    if (!data) return [];
    const map = new Map();
    for (const row of data) {
      const key = `${row.Event}__${row.Category}`;
      if (!map.has(key)) map.set(key, { event: row.Event, category: row.Category, rows: [] });
      map.get(key).rows.push(row);
    }
    let groups = Array.from(map.values());
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      groups = groups.filter((g) => g.event.toLowerCase().includes(q));
    }
    return groups;
  }, [data, query]);

  return (
    <Screen
      title="Results"
      subtitle="Rank order, per event"
      actions={<LiveStatus lastUpdated={lastUpdated} refreshing={refreshing} onRefresh={reload} />}
    >
      <div className="relative mb-4">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          placeholder="Search event…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-ink-surface border border-ink-line rounded-tag pl-9 pr-3 py-2.5 text-sm placeholder:text-muted outline-none focus:border-gold transition-colors"
        />
      </div>

      {loading ? (
        <LoadingState label="Fetching results…" />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : grouped.length === 0 ? (
        <EmptyState message="No results published yet — events show up here once judging is complete." />
      ) : (
        <div className="flex flex-col gap-5">
          {grouped.map((g) => (
            <div key={`${g.event}-${g.category}`}>
              <div className="flex items-baseline justify-between mb-2 gap-3 border-l-2 border-gold/60 pl-2.5">
                <h2 className="font-display font-bold text-lg leading-none truncate">{g.event}</h2>
                <span className="text-muted text-xs shrink-0">{g.category}</span>
              </div>
              <div className="flex flex-col gap-2">
                {g.rows.map((r) => (
                  <div key={r['Chest No']} className="flex items-center gap-3 bg-ink-surface rounded-tag border border-ink-line px-3 py-2.5 transition-colors hover:border-gold/30">
                    <RankPill rank={Number(r.Rank)} />
                    <ChestBadge number={r['Chest No']} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="font-medium truncate">{r.Participant}</div>
                      <div className="text-muted text-xs">Group {r.Group}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-bold tabular-nums">{r.Points}</div>
                      <div className="text-muted text-[11px]">pts</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </Screen>
  );
}
