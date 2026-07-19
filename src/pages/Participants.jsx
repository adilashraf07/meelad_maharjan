import { useMemo, useState } from 'react';
import { api } from '../api';
import { useLiveData } from '../useLiveData';
import Screen from '../components/Screen';
import ChestBadge from '../components/ChestBadge';
import LiveStatus from '../components/LiveStatus';
import SearchIcon from '../components/SearchIcon';
import { LoadingState, ErrorState, EmptyState } from '../components/States';

const CATEGORIES = ['ALL', 'KIDS', 'SUB JUNIOR', 'JUNIOR', 'SENIOR'];

export default function Participants() {
  const [category, setCategory] = useState('ALL');
  const [query, setQuery] = useState('');
  const { data, loading, error, reload, lastUpdated, refreshing } = useLiveData(
    () => api.participants(category === 'ALL' ? undefined : category),
    [category]
  );

  const filtered = useMemo(() => {
    if (!data) return [];
    if (!query.trim()) return data;
    const q = query.trim().toLowerCase();
    return data.filter(
      (p) => p.Name?.toLowerCase().includes(q) || String(p['Chest No']).includes(q)
    );
  }, [data, query]);

  return (
    <Screen
      title="Participants"
      subtitle={`${data?.length ?? '…'} registered`}
      actions={<LiveStatus lastUpdated={lastUpdated} refreshing={refreshing} onRefresh={reload} />}
    >
      <div className="relative mb-3">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          placeholder="Search name or chest no…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-ink-surface border border-ink-line rounded-tag pl-9 pr-3 py-2.5 text-sm placeholder:text-muted outline-none focus:border-gold transition-colors"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 -mx-5 px-5 no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`shrink-0 px-3 py-1.5 rounded-tag text-xs font-medium border transition-all active:scale-95 ${
              category === cat
                ? 'bg-gold text-ink border-gold'
                : 'bg-transparent text-muted border-ink-line hover:text-paper hover:border-paper/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : filtered.length === 0 ? (
        <EmptyState message="No participants match." />
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((p) => (
            <div key={`${p.Category}-${p['Chest No']}`} className="flex items-center gap-3 bg-ink-surface rounded-tag border border-ink-line px-3 py-2.5 transition-colors hover:border-gold/30">
              <ChestBadge number={p['Chest No']} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="font-medium truncate">{p.Name}</div>
                <div className="text-muted text-xs">{p.Category} · Group {p.Group}</div>
              </div>
              <StatusPill status={p.Status} />
            </div>
          ))}
        </div>
      )}
    </Screen>
  );
}

function StatusPill({ status }) {
  const isRegistered = status === 'Registered';
  return (
    <span
      className={`text-[10px] uppercase tracking-wide font-semibold px-2 py-1 rounded-tag ${
        isRegistered ? 'bg-ink-surface2 text-muted' : 'bg-gold/20 text-gold'
      }`}
    >
      {status}
    </span>
  );
}
