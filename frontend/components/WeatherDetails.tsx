import type { CurrentWeather } from '@/types/weather';
import { formatMetric } from '@/services/formatters';

interface WeatherDetailsProps {
  current: CurrentWeather;
}

export function WeatherDetails({ current }: WeatherDetailsProps) {
  const metrics = [
    { label: 'Feels like', value: formatMetric(current.feelsLike, 'C', true) },
    { label: 'Humidity', value: formatMetric(current.humidity, '%') },
    { label: 'Wind speed', value: formatMetric(current.windSpeed, ' km/h') },
    { label: 'Pressure', value: formatMetric(current.pressure, ' hPa') },
    { label: 'Visibility', value: formatMetric(current.visibility, ' km') }
  ];

  return (
    <dl className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="rounded-[1.35rem] border border-[color:var(--surface-border)] bg-[var(--surface-strong)] px-4 py-4"
        >
          <dt className="mb-2 text-sm font-medium text-[var(--text-soft)]">{metric.label}</dt>
          <dd className="m-0 text-lg font-extrabold text-[var(--text-main)]">{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}
