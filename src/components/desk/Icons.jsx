import { useId } from 'react';

export function LogoMark({ size = 36 }) {
  const raw = useId();
  const gid = `icube-${raw.replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gid} x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffe2ad" />
          <stop offset="0.55" stopColor="#f6b35a" />
          <stop offset="1" stopColor="#c97a2b" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="12" fill="#0b1220" />
      <rect x="1.5" y="1.5" width="37" height="37" rx="11.5" stroke={`url(#${gid})`} strokeOpacity="0.5" />
      <path
        d="M20 7.6l10.4 5.8v12.7L20 31.9l-10.4-5.8V13.4L20 7.6z"
        fill={`url(#${gid})`}
        fillOpacity="0.14"
        stroke={`url(#${gid})`}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M9.6 13.4L20 19.2l10.4-5.8M20 19.2v12.7" stroke={`url(#${gid})`} strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="20" cy="19.2" r="2.3" fill="#ffe2ad" />
    </svg>
  );
}

const ICONS = {
  truck: (
    <>
      <path d="M3 7h11v9H3z" />
      <path d="M14 10h3.6L21 13.4V16h-7z" />
      <circle cx="7" cy="17.6" r="1.9" />
      <circle cx="17.4" cy="17.6" r="1.9" />
    </>
  ),
  train: (
    <>
      <rect x="5" y="3.5" width="14" height="13" rx="3" />
      <path d="M5 10h14M8.5 16.5L6 20.5M15.5 16.5L18 20.5M8 20.5h8" />
      <circle cx="9.5" cy="12.8" r="1" />
      <circle cx="14.5" cy="12.8" r="1" />
    </>
  ),
  ship: (
    <>
      <path d="M4.2 14.6l1.6-5h12.4l1.6 5" />
      <path d="M7 9.6V5.8h10v3.8M12 5.8v8.8" />
      <path d="M3 15c2 3.2 4.6 4.6 9 4.6s7-1.4 9-4.6" />
    </>
  ),
  plane: (
    <>
      <path d="M21 3.2L2.8 10.8l5.9 2.4 2.3 6.1 3.3-5.3 6.7-10.8z" />
      <path d="M8.7 13.2l5.6 1" />
    </>
  ),
  pip: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.6" />
      <rect x="12" y="10.5" width="6.4" height="5.6" rx="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  swap: (
    <>
      <path d="M4 7.5h16M16.5 4L20 7.5 16.5 11" />
      <path d="M20 16.5H4M7.5 13L4 16.5 7.5 20" />
    </>
  ),
  arrowRight: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  arrowUpRight: <path d="M7 17L17 7M8.2 7H17v8.8" />,
  arrowDown: <path d="M12 4.5v15M6 13.5l6 6 6-6" />,
  check: <path d="M4.8 12.6l4.4 4.3L19.2 7" />,
  shield: (
    <>
      <path d="M12 3.2l7 2.9v5.5c0 4.2-2.8 7.5-7 9.3-4.2-1.8-7-5.1-7-9.3V6.1z" />
      <path d="M8.9 12l2.2 2.2 4-4.1" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.5 4 5.6 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.6-4-9s1.4-6.5 4-9z" />
    </>
  ),
  bolt: <path d="M13.2 2.5L5 13.6h5.2L10 21.5l8.6-11.9h-5.4z" />,
  layers: (
    <>
      <path d="M12 3.4l8.6 4.8L12 13 3.4 8.2z" />
      <path d="M3.4 12.3L12 17.1l8.6-4.8M3.4 16.2L12 21l8.6-4.8" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6L6 18" />,
  doc: (
    <>
      <path d="M7 3.2h6.8L18 7.4v13.4H7z" />
      <path d="M13.8 3.2v4.2H18M10 12h5M10 15.6h5" />
    </>
  ),
  cube: (
    <>
      <path d="M12 3.3l8.2 4.6v9L12 21.1l-8.2-4.2v-9L12 3.3z" />
      <path d="M3.8 7.9L12 12.5l8.2-4.6M12 12.5v8.6" />
    </>
  ),
};

export function Icon({ name, size = 20, strokeWidth = 1.8, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name] || ICONS.cube}
    </svg>
  );
}

export function ModeIcon({ mode, size = 20 }) {
  return <Icon name={mode || 'cube'} size={size} />;
}
