/**
 * ChestBadge — the signature visual element of this app.
 * Styled after the actual paper chest-number tags participants wear:
 * a small rectangular tag with two pin-holes along the top edge.
 * Used everywhere a participant is identified, instead of a generic avatar.
 */
export default function ChestBadge({ number, size = 'md' }) {
  const sizes = {
    sm: 'w-11 h-9 text-sm',
    md: 'w-14 h-11 text-base',
    lg: 'w-20 h-16 text-2xl',
  };

  return (
    <div
      className={`relative shrink-0 ${sizes[size]} bg-paper text-ink rounded-tag flex items-center justify-center font-mono font-bold tabular-nums shadow-[0_1px_0_rgba(0,0,0,0.25)]`}
      aria-hidden="true"
    >
      <span className="absolute top-[3px] left-[5px] w-[3px] h-[3px] rounded-full bg-ink/25" />
      <span className="absolute top-[3px] right-[5px] w-[3px] h-[3px] rounded-full bg-ink/25" />
      {number}
    </div>
  );
}
