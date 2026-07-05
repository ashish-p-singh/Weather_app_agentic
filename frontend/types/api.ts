import type {
  DatabaseStatus,
  FavoriteCityItem,
  SearchHistoryItem,
  WeatherData
} from '@/types/weather';

export interface ApiErrorResponse {
  success: false;
  message: string;
  details: unknown;
}

export interface WeatherApiResponse {
  success: true;
  data: WeatherData;
  database?: DatabaseStatus;
}

export interface CollectionResponse<T> {
  success: true;
  items: T[];
}

export interface ItemResponse<T> {
  success: true;
  item: T;
  message?: string;
}

export interface MessageResponse {
  success: true;
  message?: string;
  deletedCount?: number;
}

export interface FavoriteMutationPayload {
  cityName: string;
  country: string;
  latitude: number;
  longitude: number;
}

export type SearchHistoryResponse = CollectionResponse<SearchHistoryItem>;
export type FavoriteCitiesResponse = CollectionResponse<FavoriteCityItem>;
