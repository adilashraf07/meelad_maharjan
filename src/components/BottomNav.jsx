import { NavLink } from 'react-router-dom';
import { usePosterAlert } from '../usePosterAlert';

const TABS = [
  { to: '/', label: 'Home', icon: HomeIcon },
  { to: '/leaderboard', label: 'Leaders', icon: TrophyIcon },
  { to: '/results', label: 'Results', icon: FlagIcon },
  { to: '/groups', label: 'Groups', icon: LayersIcon },
  { to: '/participants', label: 'People', icon: UsersIcon },
  { to: '/posters', label: 'Posters', icon: PosterIcon },
];

export default function BottomNav() {
  const { hasNew } = usePosterAlert();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 bg-ink-soft/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
      <div className="arcade-edge arcade-edge-top absolute left-0 right-0 top-0 h-3.5 opacity-70" aria-hidden="true" />
      <div className="max-w-md mx-auto grid grid-cols-6">
        {TABS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `relative flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition-all active:scale-90 ${
                isActive ? 'text-gold' : 'text-muted hover:text-paper'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className="relative">
                  <Icon active={isActive} />
                  {to === '/posters' && hasNew && (
                    <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-lantern" />
                  )}
                </span>
                {label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

function HomeIcon({ active }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M4 11L12 4l8 7v8a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1v-8z"
        stroke="currentColor" strokeWidth={active ? 2 : 1.6} strokeLinejoin="round" />
    </svg>
  );
}
function TrophyIcon({ active }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M7 4h10v5a5 5 0 01-10 0V4z" stroke="currentColor" strokeWidth={active ? 2 : 1.6} />
      <path d="M7 5H4v2a3 3 0 003 3M17 5h3v2a3 3 0 01-3 3" stroke="currentColor" strokeWidth={active ? 2 : 1.6} />
      <path d="M12 14v3m-3 3h6M9.5 17h5" stroke="currentColor" strokeWidth={active ? 2 : 1.6} strokeLinecap="round" />
    </svg>
  );
}
function FlagIcon({ active }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M6 21V4m0 1h11l-2.5 3.5L17 12H6" stroke="currentColor" strokeWidth={active ? 2 : 1.6} strokeLinejoin="round" />
    </svg>
  );
}
function LayersIcon({ active }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l9 5-9 5-9-5 9-5z" stroke="currentColor" strokeWidth={active ? 2 : 1.6} strokeLinejoin="round" />
      <path d="M3 13l9 5 9-5" stroke="currentColor" strokeWidth={active ? 2 : 1.6} strokeLinejoin="round" />
    </svg>
  );
}
function UsersIcon({ active }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth={active ? 2 : 1.6} />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth={active ? 2 : 1.6} strokeLinecap="round" />
      <path d="M16 7a3 3 0 010 6M20 20c0-2.8-2-5-5-5.6" stroke="currentColor" strokeWidth={active ? 2 : 1.6} strokeLinecap="round" />
    </svg>
  );
}
function PosterIcon({ active }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="3" width="16" height="18" rx="1.5" stroke="currentColor" strokeWidth={active ? 2 : 1.6} />
      <circle cx="9" cy="9" r="1.6" stroke="currentColor" strokeWidth={active ? 2 : 1.6} />
      <path d="M5 17l4.5-5 3 3.2L16 11l3 5" stroke="currentColor" strokeWidth={active ? 2 : 1.6} strokeLinejoin="round" />
    </svg>
  );
}
