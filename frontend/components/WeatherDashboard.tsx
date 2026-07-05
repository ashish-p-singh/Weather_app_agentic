'use client';

import { useEffect, useState } from 'react';
import { CurrentWeatherCard } from '@/components/CurrentWeatherCard';
import { FavoriteCitiesPanel } from '@/components/FavoriteCitiesPanel';
import { ForecastGrid } from '@/components/ForecastGrid';
import { SearchBar } from '@/components/SearchBar';
import { SearchHistoryPanel } from '@/components/SearchHistoryPanel';
import { StatusBanner } from '@/components/StatusBanner';
import {
  addFavoriteCity,
  clearSearchHistory,
  deleteFavoriteCity,
  deleteSearchHistoryItem,
  fetchFavoriteCities,
  fetchSearchHistory,
  fetchWeatherByCity
} from '@/services/api';
import {
  formatDatabaseMessage,
  getSearchLabel,
  normalizeLocationKey,
  sanitizeCityInput
} from '@/services/formatters';
import { getDashboardTheme } from '@/services/theme';
import type {
  FavoriteCityItem,
  SearchHistoryItem,
  WeatherData
} from '@/types/weather';

type StatusTone = 'neutral' | 'success' | 'error';

interface StatusState {
  message: string;
  tone: StatusTone;
}

const initialStatus: StatusState = {
  message: 'Search for a city to load live weather and sync recent searches with MongoDB.',
  tone: 'neutral'
};

export function WeatherDashboard() {
  const [query, setQuery] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [favorites, setFavorites] = useState<FavoriteCityItem[]>([]);
  const [status, setStatus] = useState<StatusState>(initialStatus);
  const [isWeatherLoading, setIsWeatherLoading] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [favoritesError, setFavoritesError] = useState<string | null>(null);

  const themeStyle = getDashboardTheme(weather?.current.iconKey);
  const currentLocationKey = weather
    ? normalizeLocationKey(weather.location.city, weather.location.country)
    : '';
  const isCurrentFavorite = favorites.some((item) => item.normalizedKey === currentLocationKey);

  useEffect(() => {
    void refreshSavedCollections();
  }, []);

  async function refreshSavedCollections() {
    const [historyResult, favoritesResult] = await Promise.allSettled([
      fetchSearchHistory(),
      fetchFavoriteCities()
    ]);

    if (historyResult.status === 'fulfilled') {
      setHistory(historyResult.value.items);
      setHistoryError(null);
    } else {
      setHistory([]);
      setHistoryError(historyResult.reason instanceof Error ? historyResult.reason.message : 'Could not load recent searches.');
    }

    if (favoritesResult.status === 'fulfilled') {
      setFavorites(favoritesResult.value.items);
      setFavoritesError(null);
    } else {
      setFavorites([]);
      setFavoritesError(
        favoritesResult.reason instanceof Error ? favoritesResult.reason.message : 'Could not load favorite cities.'
      );
    }
  }

  async function handleSearch(searchText?: string) {
    const sanitizedCity = sanitizeCityInput(searchText ?? query);

    if (!sanitizedCity) {
      setStatus({
        message: 'Please enter a city name before searching.',
        tone: 'error'
      });
      return;
    }

    setIsWeatherLoading(true);
    setStatus({
      message: `Loading weather for ${sanitizedCity}...`,
      tone: 'neutral'
    });
    setQuery(sanitizedCity);

    try {
      const payload = await fetchWeatherByCity(sanitizedCity);
      setWeather(payload.data);
      await refreshSavedCollections();

      const databaseMessage = formatDatabaseMessage(payload.database);
      setStatus({
        message:
          databaseMessage ??
          `Weather loaded for ${getSearchLabel(payload.data.location.city, payload.data.location.country)}.`,
        tone: payload.database?.saved === false ? 'neutral' : 'success'
      });
    } catch (error) {
      setStatus({
        message: error instanceof Error ? error.message : 'Could not load weather data.',
        tone: 'error'
      });
    } finally {
      setIsWeatherLoading(false);
    }
  }

  async function handleAddFavorite() {
    if (!weather) {
      return;
    }

    try {
      const { location } = weather;
      const payload = await addFavoriteCity({
        cityName: location.city,
        country: location.country,
        latitude: location.latitude,
        longitude: location.longitude
      });

      await refreshSavedCollections();
      setStatus({
        message: payload.message ?? `${location.city} added to favorites.`,
        tone: 'success'
      });
    } catch (error) {
      setStatus({
        message: error instanceof Error ? error.message : 'Could not add the city to favorites.',
        tone: 'error'
      });
    }
  }

  async function handleDeleteHistoryItem(id: string) {
    try {
      const payload = await deleteSearchHistoryItem(id);
      await refreshSavedCollections();
      setStatus({
        message: payload.message ?? 'Search history item deleted.',
        tone: 'success'
      });
    } catch (error) {
      setStatus({
        message: error instanceof Error ? error.message : 'Could not delete the history item.',
        tone: 'error'
      });
    }
  }

  async function handleClearHistory() {
    try {
      const payload = await clearSearchHistory();
      await refreshSavedCollections();
      setStatus({
        message: payload.message ?? 'Search history cleared.',
        tone: 'success'
      });
    } catch (error) {
      setStatus({
        message: error instanceof Error ? error.message : 'Could not clear search history.',
        tone: 'error'
      });
    }
  }

  async function handleDeleteFavorite(id: string) {
    try {
      const payload = await deleteFavoriteCity(id);
      await refreshSavedCollections();
      setStatus({
        message: payload.message ?? 'Favorite city removed.',
        tone: 'success'
      });
    } catch (error) {
      setStatus({
        message: error instanceof Error ? error.message : 'Could not remove the favorite city.',
        tone: 'error'
      });
    }
  }

  return (
    <main
      style={themeStyle}
      className="min-h-screen overflow-hidden px-4 py-4 text-[var(--text-main)] transition-colors duration-500 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative rounded-[2.5rem] p-6 md:p-8 lg:p-10">
          <div className="pointer-events-none absolute inset-0 -z-10 rounded-[2.5rem] bg-transparent" />
          <div
            className="pointer-events-none absolute -left-12 top-0 -z-10 h-72 w-72 rounded-full blur-3xl md:h-96 md:w-96"
            style={{ backgroundColor: 'var(--glow-strong)' }}
          />

          <section className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(24rem,32rem)] xl:items-end">
            <div className="space-y-4">
              <p className="inline-flex rounded-full border border-[color:var(--surface-border)] bg-[var(--surface)] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--accent-strong)] backdrop-blur">
                Next.js + Express weather desk
              </p>
              <div className="space-y-4">
                <h1 className="font-display max-w-4xl text-5xl leading-none md:text-7xl">
                  Track live weather with a real frontend-backend split.
                </h1>
                <p className="max-w-3xl text-base leading-8 text-[var(--text-soft)] md:text-lg">
                  The Next.js frontend handles the experience, while Express, MongoDB, and Open-Meteo stay fully separate on the backend API.
                </p>
              </div>
            </div>

            <SearchBar
              value={query}
              onChange={setQuery}
              onSubmit={() => void handleSearch()}
              isLoading={isWeatherLoading}
            />
          </section>

          <div className="mt-5">
            <StatusBanner message={status.message} tone={status.tone} />
          </div>

          <section className="mt-6 grid gap-6">
            <CurrentWeatherCard
              weather={weather}
              isLoading={isWeatherLoading}
              isFavorite={isCurrentFavorite}
              onAddFavorite={() => void handleAddFavorite()}
            />

            <ForecastGrid
              forecast={weather?.forecast ?? []}
              hasWeather={Boolean(weather)}
              isLoading={isWeatherLoading}
            />

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
              <SearchHistoryPanel
                items={history}
                errorMessage={historyError}
                onSearchAgain={(searchLabel) => void handleSearch(searchLabel)}
                onDeleteItem={(id) => void handleDeleteHistoryItem(id)}
                onClearAll={() => void handleClearHistory()}
              />

              <FavoriteCitiesPanel
                items={favorites}
                errorMessage={favoritesError}
                onLoadCity={(searchLabel) => void handleSearch(searchLabel)}
                onRemoveCity={(id) => void handleDeleteFavorite(id)}
              />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
