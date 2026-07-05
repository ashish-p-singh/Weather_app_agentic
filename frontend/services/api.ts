import type {
  CollectionResponse,
  FavoriteMutationPayload,
  MessageResponse,
  WeatherApiResponse
} from '@/types/api';
import type { FavoriteCityItem, SearchHistoryItem } from '@/types/weather';

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000').replace(/\/$/, '');

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);

  if (init?.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers,
      cache: 'no-store'
    });
  } catch (error) {
    throw new Error('Network failure. Make sure the Express backend is running.');
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message ?? 'The backend returned an unexpected response.');
  }

  return payload as T;
}

export function fetchWeatherByCity(city: string) {
  return request<WeatherApiResponse>(`/api/weather?city=${encodeURIComponent(city)}`);
}

export function fetchSearchHistory() {
  return request<CollectionResponse<SearchHistoryItem>>('/api/history');
}

export function deleteSearchHistoryItem(id: string) {
  return request<MessageResponse>(`/api/history/${id}`, {
    method: 'DELETE'
  });
}

export function clearSearchHistory() {
  return request<MessageResponse>('/api/history', {
    method: 'DELETE'
  });
}

export function fetchFavoriteCities() {
  return request<CollectionResponse<FavoriteCityItem>>('/api/favorites');
}

export function addFavoriteCity(payload: FavoriteMutationPayload) {
  return request<MessageResponse>(`/api/favorites`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function deleteFavoriteCity(id: string) {
  return request<MessageResponse>(`/api/favorites/${id}`, {
    method: 'DELETE'
  });
}
