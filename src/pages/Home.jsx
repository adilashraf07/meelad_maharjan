import { api } from '../api';
import { useLiveData } from '../useLiveData';
import { EVENT_TITLE } from '../config';
import { toDirectImageUrl } from '../utils';
import Screen from '../components/Screen';
import LiveStatus from '../components/LiveStatus';
import { LoadingState, ErrorState } from '../components/States';
import { Link } from 'react-router-dom';

export default function Home() {
  const summary = useLiveData(() => api.summary(), [], 'summary');
  const groupLb = useLiveData(() => api.groupLeaderboard(), [], 'groupLeaderboard');
  const posters = useLiveData(() => api.posters(), [], 'posters');
  const latestPoster = (posters.data || [])
    .filter((p) => String(p.Published || 'Yes').toLowerCase() !== 'no')
    .sort((a, b) => new Date(b.Date || 0) - new Date(a.Date || 0))[0];

  return (
    <Screen
      title={EVENT_TITLE}
      subtitle="Live competition dashboard"
      actions={
        <LiveStatus
          lastUpdated={summary.lastUpdated}
          refreshing={summary.refreshing}
          onRefresh={() => {
            summary.reload();
            groupLb.reload();
          }}
        />
      }
    >
      {summary.error ? (
        <ErrorState message={summary.error} onRetry={summary.reload} />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {summary.loading ? (
              [1, 2].map((key) => (
                <div key={key} className="h-20 rounded-tag bg-ink-surface animate-pulse" />
              ))
            ) : (
              <>
                <StatCard label="Participants" value={summary.data.totalParticipants} />
                <StatCard label="Event entries" value={summary.data.totalEventRegistrations} />
              </>
            )}
          </div>

          {latestPoster && (
            <Link
              to="/posters"
              className="flex items-center gap-3 bg-ink-surface rounded-tag border border-ink-line p-2 mb-6 active:scale-[0.98] transition-transform"
            >
              <img
                src={toDirectImageUrl(latestPoster.ImageURL)}
                alt={latestPoster.Title || 'Latest poster'}
                className="w-14 h-14 rounded-tag object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="text-[10px] uppercase tracking-wide font-semibold text-lantern">Just released</div>
                <div className="text-sm font-medium truncate">{latestPoster.Title || 'New poster'}</div>
              </div>
              <span className="text-gold text-xs font-medium shrink-0 pr-2">View →</span>
            </Link>
          )}

          <SectionLabel>By category</SectionLabel>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {summary.loading
              ? [1, 2, 3, 4].map((key) => (
                  <div key={key} className="h-16 rounded-tag bg-ink-surface animate-pulse" />
                ))
              : Object.entries(summary.data.participantsByCategory || {}).map(([cat, count]) => (
                  <div key={cat} className="bg-ink-surface rounded-tag px-4 py-3 border border-ink-line">
                    <div className="text-muted text-xs uppercase tracking-wide">{cat}</div>
                    <div className="font-mono font-bold text-xl tabular-nums mt-0.5">{count}</div>
                  </div>
                ))}
          </div>

          <div className="flex items-center justify-between mb-2">
            <SectionLabel>Group standings</SectionLabel>
            <Link to="/leaderboard" className="text-xs text-gold font-medium">See all →</Link>
          </div>
          {groupLb.loading ? (
            <div className="h-16 rounded-tag bg-ink-surface animate-pulse mb-6" />
          ) : groupLb.error ? (
            <p className="text-muted text-sm mb-6">Group standings unavailable.</p>
          ) : (
            <div className="flex gap-2 mb-6">
              {(groupLb.data || []).map((g) => {
                const rank = Number(g.Rank);
                const topColor = { 1: '#D9A93B', 2: '#C3CDC8', 3: '#C97A4A' }[rank];
                return (
                  <div
                    key={g.Group}
                    className="flex-1 bg-ink-surface rounded-tag border border-ink-line px-3 py-3 text-center border-t-2"
                    style={topColor ? { borderTopColor: topColor } : undefined}
                  >
                    <div className="font-display font-bold text-3xl leading-none">{g.Group}</div>
                    <div className="font-mono text-sm tabular-nums text-gold mt-1">{g['Total Points']} pts</div>
                    <div className="text-muted text-[11px] mt-0.5">Rank {g.Rank}</div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </Screen>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-ink-surface rounded-tag border border-ink-line px-4 py-3">
      <div className="text-muted text-xs">{label}</div>
      <div className="font-mono font-bold text-2xl tabular-nums mt-0.5">{value}</div>
    </div>
  );
}

function SectionLabel({ children }) {
  return <div className="text-muted text-xs uppercase tracking-wide font-semibold">{children}</div>;
}
