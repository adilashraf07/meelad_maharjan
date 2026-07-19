import { api } from '../api';
import { useLiveData } from '../useLiveData';
import Screen from '../components/Screen';
import RankPill from '../components/RankPill';
import LiveStatus from '../components/LiveStatus';
import { LoadingState, ErrorState, EmptyState } from '../components/States';

export default function Leaderboard() {
  const { data, loading, error, reload, lastUpdated, refreshing } = useLiveData(() => api.groupLeaderboard(), []);

  return (
    <Screen
      title="Leaderboard"
      subtitle="Group standings"
      actions={<LiveStatus lastUpdated={lastUpdated} refreshing={refreshing} onRefresh={reload} />}
    >
      {loading ? (
        <LoadingState label="Fetching group totals…" />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : !data || data.length === 0 ? (
        <EmptyState message="No group scores yet." />
      ) : (
        <div className="flex flex-col gap-3">
          {data.map((g) => (
            <div key={g.Group} className="flex items-center gap-4 bg-ink-surface rounded-tag border border-ink-line px-4 py-4 transition-colors hover:border-gold/30">
              <RankPill rank={Number(g.Rank)} />
              <div className="font-display font-bold text-4xl leading-none">{g.Group}</div>
              <div className="flex-1" />
              <div className="text-right">
                <div className="font-mono font-bold text-xl tabular-nums">{g['Total Points']}</div>
                <div className="text-muted text-xs">points</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Screen>
  );
}
