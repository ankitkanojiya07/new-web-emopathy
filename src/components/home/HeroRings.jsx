import { useId } from 'react';

const RINGS = [
  { r: 463, opacity: 0.5 },
  { r: 593, opacity: 0.13 },
  { r: 698.5, opacity: 0.07 },
];

const DOTS = [
  { r: 463, size: 7, duration: 38, start: 20, delay: 0 },
  { r: 593, size: 6, duration: 52, start: 200, delay: 0.7 },
  { r: 698.5, size: 5, duration: 64, start: 120, delay: 1.4 },
  { r: 593, size: 4, duration: 46, start: 330, delay: 2.1 },
];

/** Concentric rings with dots slowly orbiting them, behind the hero phone. */
export default function HeroRings({ size, style }) {
  const gradientId = useId().replace(/:/g, '');
  return (
    <svg
      aria-hidden="true"
      viewBox="-960 -960 1920 1920"
      width={size}
      height={size}
      className="pointer-events-none absolute max-w-none"
      style={style}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="-329" x2="0" y2="15" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6343AC" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle r="345" fill={`url(#${gradientId})`} />
      {RINGS.map((ring) => (
        <circle
          key={ring.r}
          r={ring.r}
          fill="none"
          stroke="#6343AC"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          style={{ opacity: ring.opacity }}
        />
      ))}
      {DOTS.map((dot, i) => (
        <g key={i} style={{ rotate: `${dot.start}deg` }}>
          <g className="hero-orbit" style={{ animationDuration: `${dot.duration}s` }}>
            <circle
              cx={dot.r}
              cy="0"
              r={dot.size}
              fill="#a77bff"
              className="hero-dot"
              style={{ animationDelay: `${dot.delay}s` }}
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
