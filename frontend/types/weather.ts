export interface DatabaseStatus {
  available: boolean;
  saved: boolean;
  message: string;
}

export interface WeatherLocation {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface CurrentWeather {
  temperature: number | null;
  feelsLike: number | null;
  condition: string;
  iconKey: string;
  humidity: number | null;
  windSpeed: number | null;
  pressure: number | null;
  visibility: number | null;
  isDay: boolean;
}

export interface ForecastDay {
  date: string;
  day: string;
  condition: string;
  iconKey: string;
  temperatureMax: number | null;
  temperatureMin: number | null;
  feelsLikeMax: number | null;
  feelsLikeMin: number | null;
  precipitationChance: number | null;
}

export interface WeatherData {
  location: WeatherLocation;
  current: CurrentWeather;
  forecast: ForecastDay[];
}

export interface SearchHistoryItem {
  _id: string;
  cityName: string;
  country: string;
  latitude: number;
  longitude: number;
  normalizedKey: string;
  searchedAt: string;
}

export interface FavoriteCityItem {
  _id: string;
  cityName: string;
  country: string;
  latitude: number;
  longitude: number;
  normalizedKey: string;
  addedAt: string;
}
