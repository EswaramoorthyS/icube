import { useId } from 'react';

/**
 * Lightweight sparkline. `points` are percentage levels (100 = base price).
 */
export default function Sparkline({
  points,
  color = '#f6b35a',
  width = 120,
  height = 36,
  strokeWidth = 1.8,
  area = true,
  className = '',
}) {
  const raw = useId();
  const gid = `spark-${raw.replace(/[^a-zA-Z0-9]/g, '')}`;
  if (!Array.isArray(points) || points.length < 2) return null;

  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const pad = 2;
  const stepX = (width - pad * 2) / (points.length - 1);
  const coords = points.map((point, index) => [
    pad + index * stepX,
    pad + (height - pad * 2) * (1 - (point - min) / range),
  ]);
  const line = coords
    .map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`)
    .join(' ');
  const areaPath = `${line} L${(width - pad).toFixed(2)},${height} L${pad},${height} Z`;

  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.34" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {area && <path d={areaPath} fill={`url(#${gid})`} />}
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
