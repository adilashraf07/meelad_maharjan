import { useState } from 'react';
import { api } from '../api';
import { useLiveData } from '../useLiveData';
import Screen from '../components/Screen';
import ChestBadge from '../components/ChestBadge';
import LiveStatus from '../components/LiveStatus';
import { LoadingState, ErrorState, EmptyState } from '../components/States';

const GROUPS = ['A', 'B', 'C'];

export default function Groups() {
  const [group, setGroup] = useState('A');
  const { data, loading, error, reload, lastUpdated, refreshing } = useLiveData(() => api.groupList(group), [group]);

  return (
    <Screen
      title="Groups"
      subtitle="Who's assigned where"
      actions={<LiveStatus lastUpdated={lastUpdated} refreshing={refreshing} onRefresh={reload} />}
    >
      <div className="flex bg-ink-surface rounded-tag p-1 mb-4 border border-ink-line">
        {GROUPS.map((g) => (
          <button
            key={g}
            onClick={() => setGroup(g)}
            className={`flex-1 py-2 rounded-[4px] font-display font-bold text-lg transition-all active:scale-95 ${
              group === g ? 'bg-ink-surface2 text-gold' : 'text-muted'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : !data || data.length === 0 ? (
        <EmptyState message={`No participants in Group ${group} yet.`} />
      ) : (
        <div className="flex flex-col gap-2">
          {data.map((p) => (
            <div key={`${p.Category}-${p['Chest No']}`} className="flex items-center gap-3 bg-ink-surface rounded-tag border border-ink-line px-3 py-2.5 transition-colors hover:border-gold/30">
              <ChestBadge number={p['Chest No']} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="font-medium truncate">{p.Name}</div>
                <div className="text-muted text-xs">{p.Category}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Screen>
  );
}
