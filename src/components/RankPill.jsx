const RANK_STYLES = {
  1: 'bg-gold text-ink',
  2: 'bg-silver text-ink',
  3: 'bg-bronze text-ink',
};

export default function RankPill({ rank }) {
  const style = RANK_STYLES[rank] || 'bg-transparent text-paper ring-1 ring-inset ring-ink-line';
  return (
    <div
      className={`w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-lg shrink-0 ${style}`}
    >
      {rank}
    </div>
  );
}
