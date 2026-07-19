export function LoadingState({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col gap-3 py-10">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-16 rounded-tag bg-ink-surface animate-pulse" />
      ))}
      <p className="text-center text-muted text-sm mt-1">{label}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="py-10 text-center">
      <p className="text-paper font-medium mb-1">Couldn't load this.</p>
      <p className="text-muted text-sm mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 rounded-tag bg-ink-surface2 text-paper text-sm font-medium hover:bg-ink-surface2/80 active:scale-95 transition-all"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ message }) {
  return (
    <div className="py-14 flex flex-col items-center text-center">
      <div className="w-11 h-9 rounded-tag border border-dashed border-ink-line mb-3 relative">
        <span className="absolute top-[3px] left-[5px] w-[3px] h-[3px] rounded-full bg-ink-line" />
        <span className="absolute top-[3px] right-[5px] w-[3px] h-[3px] rounded-full bg-ink-line" />
      </div>
      <p className="text-muted text-sm max-w-[220px]">{message}</p>
    </div>
  );
}
