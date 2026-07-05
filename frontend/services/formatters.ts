import type { DatabaseStatus } from '@/types/weather';

export function sanitizeCityInput(value: string) {
  return value.trim().replace(/\s+/g, ' ');
}

export function normalizeLocationKey(cityName: string, country: string) {
  return `${cityName}-${country}`.trim().toLowerCase().replace(/\s+/g, '-');
}

export function getSearchLabel(cityName: string, country: string) {
  return `${cityName}, ${country}`;
}

export function formatMetric(
  value: number | null | undefined,
  suffix = '',
  includeDegreeSymbol = false
) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return includeDegreeSymbol ? `-- deg${suffix ? ` ${suffix}` : ''}` : `--${suffix}`;
  }

  if (includeDegreeSymbol) {
    return `${value} deg${suffix ? ` ${suffix}` : ''}`;
  }

  return `${value}${suffix}`;
}

export function formatDateTime(dateString: string, prefix: string) {
  const formatted = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(dateString));

  return `${prefix} ${formatted}`;
}

export function formatDatabaseMessage(database?: DatabaseStatus | null) {
  if (!database?.message) {
    return null;
  }

  return database.message;
}
