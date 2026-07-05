import type { WeatherData } from '@/types/weather';
import { formatMetric } from '@/services/formatters';
import { LoadingState } from '@/components/LoadingState';
import { WeatherDetails } from '@/components/WeatherDetails';
import { WeatherIcon } from '@/components/WeatherIcon';

interface CurrentWeatherCardProps {
  weather: WeatherData | null;
  isLoading: boolean;
  isFavorite: boolean;
  onAddFavorite: () => void;
}

export function CurrentWeatherCard({
  weather,
  isLoading,
  isFavorite,
  onAddFavorite
}: CurrentWeatherCardProps) {
  return (
    <section className="rounded-[2rem] border border-[color:var(--surface-border)] bg-[var(--surface)] p-5 shadow-[0_24px_70px_rgba(8,15,23,0.12)] backdrop-blur md:p-6">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
            Current conditions
          </p>
          <h2 className="text-2xl font-bold md:text-3xl">
            {weather ? `${weather.location.city}, ${weather.location.country}` : 'Search a city to get started'}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--text-soft)] md:text-base">
            {weather
              ? `${weather.location.timezone} | ${weather.location.latitude.toFixed(2)}, ${weather.location.longitude.toFixed(2)}`
              : 'Live temperature, atmospheric details, and dynamic weather styling will appear here after a search.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onAddFavorite}
          disabled={!weather || isFavorite || isLoading}
          className="inline-flex items-center justify-center rounded-[1.15rem] border border-[color:var(--surface-border)] bg-[var(--surface-strong)] px-4 py-3 text-sm font-bold text-[var(--accent-strong)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isFavorite ? 'Saved to favorites' : 'Add to favorites'}
        </button>
      </div>

      {!weather && isLoading ? (
        <LoadingState
          title="Fetching live weather"
          description="The Express backend is requesting fresh forecast data for your city."
        />
      ) : weather ? (
        <div className="space-y-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <WeatherIcon iconKey={weather.current.iconKey} size="lg" />
              <div>
                <p className="text-5xl font-black tracking-[-0.08em] text-[var(--text-main)] md:text-6xl">
                  {formatMetric(weather.current.temperature, 'C', true)}
                </p>
                <p className="mt-2 text-base text-[var(--text-soft)] md:text-lg">
                  {weather.current.condition}
                </p>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-[color:var(--surface-border)] bg-[var(--surface-strong)] px-4 py-3 text-sm leading-6 text-[var(--text-soft)]">
              <p className="mb-1 font-semibold text-[var(--text-main)]">Current summary</p>
              <p className="mb-0">
                Feels like {formatMetric(weather.current.feelsLike, 'C', true)} with visibility near{' '}
                {formatMetric(weather.current.visibility, ' km')}.
              </p>
            </div>
          </div>

          <WeatherDetails current={weather.current} />
        </div>
      ) : (
        <div className="rounded-[1.75rem] border border-dashed border-[color:var(--surface-border)] bg-[var(--surface-strong)] px-5 py-10 text-center">
          <p className="text-base font-semibold text-[var(--text-main)]">No weather loaded yet</p>
          <p className="mt-2 text-sm leading-6 text-[var(--text-soft)]">
            Search for any city to load current weather, forecast details, recent history, and favorites.
          </p>
        </div>
      )}
    </section>
  );
}
