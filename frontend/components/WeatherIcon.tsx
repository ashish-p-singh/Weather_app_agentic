import type { ReactNode } from 'react';

interface WeatherIconProps {
  iconKey?: string;
  size?: 'sm' | 'lg';
}

const iconPaths: Record<string, ReactNode> = {
  'clear-day': (
    <>
      <circle cx="24" cy="24" r="8" />
      <path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.5 10.5l3.8 3.8M33.7 33.7l3.8 3.8M37.5 10.5l-3.8 3.8M14.3 33.7l-3.8 3.8" />
    </>
  ),
  'clear-night': (
    <>
      <path d="M31.5 8.5a15 15 0 1 0 8 27.7A16 16 0 1 1 31.5 8.5z" />
      <path d="M13 12h2M12 19h4M34 14h4M36 22h2" />
    </>
  ),
  'partly-cloudy-day': (
    <>
      <path d="M16 18a7 7 0 1 1 13.3-3" />
      <path d="M18 7v3M9 16h3M13 11l2 2" />
      <path d="M18 37h16a7 7 0 0 0 .3-14 9 9 0 0 0-17.5-2.4A6.5 6.5 0 0 0 18 37z" />
    </>
  ),
  'partly-cloudy-night': (
    <>
      <path d="M17 17.5a8.5 8.5 0 0 1 8.5-8.3 10 10 0 0 0 0 13.8" />
      <path d="M18 37h16a7 7 0 0 0 .3-14 9 9 0 0 0-17.5-2.4A6.5 6.5 0 0 0 18 37z" />
    </>
  ),
  cloudy: <path d="M14 36h20a8 8 0 0 0 .2-16A10.5 10.5 0 0 0 14.6 17 7.5 7.5 0 0 0 14 36z" />,
  fog: (
    <>
      <path d="M14 23h20a7 7 0 0 0 .2-14A9 9 0 0 0 17 12.4" />
      <path d="M10 29h28M12 34h24M15 39h18" />
    </>
  ),
  drizzle: (
    <>
      <path d="M14 24h20a7.5 7.5 0 0 0 .2-15A9.5 9.5 0 0 0 15.4 12" />
      <path d="M18 31l-1.5 3M24 31l-1.5 3M30 31l-1.5 3M21 36l-1.5 3M27 36l-1.5 3" />
    </>
  ),
  rain: (
    <>
      <path d="M14 22h20a7.5 7.5 0 0 0 .2-15A9.5 9.5 0 0 0 15.4 10" />
      <path d="M18 30l-2 6M24 30l-2 8M30 30l-2 6" />
    </>
  ),
  snow: (
    <>
      <path d="M14 22h20a7.5 7.5 0 0 0 .2-15A9.5 9.5 0 0 0 15.4 10" />
      <path d="M18 32h0M18 32v6M15.5 35h5M16.1 33.1l3.8 3.8M19.9 33.1l-3.8 3.8" />
      <path d="M30 32h0M30 32v6M27.5 35h5M28.1 33.1l3.8 3.8M31.9 33.1l-3.8 3.8" />
    </>
  ),
  storm: (
    <>
      <path d="M14 22h20a7.5 7.5 0 0 0 .2-15A9.5 9.5 0 0 0 15.4 10" />
      <path d="M23 29h5l-3 6h4l-7 9 2-7h-4z" />
    </>
  )
};

export function WeatherIcon({ iconKey = 'cloudy', size = 'sm' }: WeatherIconProps) {
  const wrapperSize =
    size === 'lg'
      ? 'h-24 w-24 rounded-[1.75rem] md:h-28 md:w-28'
      : 'h-14 w-14 rounded-2xl';

  return (
    <div
      className={`${wrapperSize} grid shrink-0 place-items-center border border-[color:var(--surface-border)] bg-[var(--surface-strong)] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]`}
    >
      <svg
        viewBox="0 0 48 48"
        aria-hidden="true"
        className="h-[68%] w-[68%]"
        style={{
          stroke: 'var(--accent-strong)',
          strokeWidth: 1.8,
          fill: 'none',
          strokeLinecap: 'round',
          strokeLinejoin: 'round'
        }}
      >
        {iconPaths[iconKey] ?? iconPaths.cloudy}
      </svg>
    </div>
  );
}
