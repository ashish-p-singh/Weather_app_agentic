import type { ForecastDay } from '@/types/weather';
import { formatMetric } from '@/services/formatters';
import { LoadingState } from '@/components/LoadingState';
import { WeatherIcon } from '@/components/WeatherIcon';

interface ForecastGridProps {
  forecast: ForecastDay[];
  hasWeather: boolean;
  isLoading: boolean;
}

export function ForecastGrid({ forecast, hasWeather, isLoading }: ForecastGridProps) {
  return (
    <section className="rounded-[2rem] border border-[color:var(--surface-border)] bg-[var(--surface)] p-5 shadow-[0_24px_70px_rgba(8,15,23,0.12)] backdrop-blur md:p-6">
      <div className="mb-6">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
          Upcoming forecast
        </p>
        <h2 className="text-2xl font-bold md:text-3xl">Next 6 days</h2>
      </div>

      {!hasWeather && isLoading ? (
        <LoadingState
          title="Building the forecast"
          description="Daily temperature ranges and precipitation probabilities are on the way."
        />
      ) : forecast.length > 0 ? (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
          {forecast.map((day) => (
            <article
              key={day.date}
              className="rounded-[1.5rem] border border-[color:var(--surface-border)] bg-[var(--surface-strong)] p-4"
            >
              <p className="mb-3 text-base font-extrabold text-[var(--text-main)]">{day.day}</p>
              <WeatherIcon iconKey={day.iconKey} />
              <p className="mt-3 text-sm font-semibold text-[var(--text-main)]">{day.condition}</p>
              <p className="mt-3 text-lg font-black text-[var(--text-main)]">
                {formatMetric(day.temperatureMax, ' deg')} / {formatMetric(day.temperatureMin, ' deg')}
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--text-soft)]">
                Feels like {formatMetric(day.feelsLikeMax, ' deg')} / {formatMetric(day.feelsLikeMin, ' deg')}
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--text-soft)]">
                Rain chance: {day.precipitationChance ?? 0}%
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-[1.75rem] border border-dashed border-[color:var(--surface-border)] bg-[var(--surface-strong)] px-5 py-10 text-center">
          <p className="text-base font-semibold text-[var(--text-main)]">Forecast unavailable</p>
          <p className="mt-2 text-sm leading-6 text-[var(--text-soft)]">
            Search for a city to load its daily outlook from the backend weather service.
          </p>
        </div>
      )}
    </section>
  );
}
