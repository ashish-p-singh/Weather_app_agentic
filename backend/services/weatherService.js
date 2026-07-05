import { AppError } from '../middleware/errorHandler.js';

const GEO_ENDPOINT = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_ENDPOINT = 'https://api.open-meteo.com/v1/forecast';

const weatherCodeMap = {
  0: {
    label: 'Clear sky',
    iconDay: 'clear-day',
    iconNight: 'clear-night'
  },
  1: {
    label: 'Mainly clear',
    iconDay: 'partly-cloudy-day',
    iconNight: 'partly-cloudy-night'
  },
  2: {
    label: 'Partly cloudy',
    iconDay: 'partly-cloudy-day',
    iconNight: 'partly-cloudy-night'
  },
  3: {
    label: 'Overcast',
    iconDay: 'cloudy',
    iconNight: 'cloudy'
  },
  45: {
    label: 'Fog',
    iconDay: 'fog',
    iconNight: 'fog'
  },
  48: {
    label: 'Depositing rime fog',
    iconDay: 'fog',
    iconNight: 'fog'
  },
  51: {
    label: 'Light drizzle',
    iconDay: 'drizzle',
    iconNight: 'drizzle'
  },
  53: {
    label: 'Moderate drizzle',
    iconDay: 'drizzle',
    iconNight: 'drizzle'
  },
  55: {
    label: 'Dense drizzle',
    iconDay: 'drizzle',
    iconNight: 'drizzle'
  },
  56: {
    label: 'Light freezing drizzle',
    iconDay: 'drizzle',
    iconNight: 'drizzle'
  },
  57: {
    label: 'Dense freezing drizzle',
    iconDay: 'drizzle',
    iconNight: 'drizzle'
  },
  61: {
    label: 'Slight rain',
    iconDay: 'rain',
    iconNight: 'rain'
  },
  63: {
    label: 'Moderate rain',
    iconDay: 'rain',
    iconNight: 'rain'
  },
  65: {
    label: 'Heavy rain',
    iconDay: 'rain',
    iconNight: 'rain'
  },
  66: {
    label: 'Light freezing rain',
    iconDay: 'rain',
    iconNight: 'rain'
  },
  67: {
    label: 'Heavy freezing rain',
    iconDay: 'rain',
    iconNight: 'rain'
  },
  71: {
    label: 'Slight snow fall',
    iconDay: 'snow',
    iconNight: 'snow'
  },
  73: {
    label: 'Moderate snow fall',
    iconDay: 'snow',
    iconNight: 'snow'
  },
  75: {
    label: 'Heavy snow fall',
    iconDay: 'snow',
    iconNight: 'snow'
  },
  77: {
    label: 'Snow grains',
    iconDay: 'snow',
    iconNight: 'snow'
  },
  80: {
    label: 'Slight rain showers',
    iconDay: 'rain',
    iconNight: 'rain'
  },
  81: {
    label: 'Moderate rain showers',
    iconDay: 'rain',
    iconNight: 'rain'
  },
  82: {
    label: 'Violent rain showers',
    iconDay: 'storm',
    iconNight: 'storm'
  },
  85: {
    label: 'Slight snow showers',
    iconDay: 'snow',
    iconNight: 'snow'
  },
  86: {
    label: 'Heavy snow showers',
    iconDay: 'snow',
    iconNight: 'snow'
  },
  95: {
    label: 'Thunderstorm',
    iconDay: 'storm',
    iconNight: 'storm'
  },
  96: {
    label: 'Thunderstorm with hail',
    iconDay: 'storm',
    iconNight: 'storm'
  },
  99: {
    label: 'Thunderstorm with heavy hail',
    iconDay: 'storm',
    iconNight: 'storm'
  }
};

function roundValue(value) {
  return typeof value === 'number' ? Math.round(value) : null;
}

function formatVisibility(visibilityInMeters) {
  if (typeof visibilityInMeters !== 'number') {
    return null;
  }

  return Number((visibilityInMeters / 1000).toFixed(1));
}

function getWeatherDescriptor(code, isDay) {
  const descriptor = weatherCodeMap[code] || {
    label: 'Unknown conditions',
    iconDay: 'cloudy',
    iconNight: 'cloudy'
  };

  return {
    condition: descriptor.label,
    iconKey: isDay ? descriptor.iconDay : descriptor.iconNight
  };
}

function formatDayLabel(dateString) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short'
  }).format(new Date(`${dateString}T12:00:00`));
}

async function geocodeCity(city) {
  const searchParams = new URLSearchParams({
    name: city,
    count: '1',
    language: 'en',
    format: 'json'
  });

  let response;

  try {
    response = await fetch(`${GEO_ENDPOINT}?${searchParams.toString()}`);
  } catch (error) {
    throw new AppError(503, 'Unable to reach the geocoding service. Please check your network connection.');
  }

  if (!response.ok) {
    throw new AppError(502, 'The geocoding service returned an unexpected response.');
  }

  const data = await response.json();

  if (!Array.isArray(data.results) || data.results.length === 0) {
    throw new AppError(404, 'City not found. Try another city name.');
  }

  return data.results[0];
}

async function fetchForecast(latitude, longitude) {
  const searchParams = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    timezone: 'auto',
    forecast_days: '6',
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'weather_code',
      'pressure_msl',
      'wind_speed_10m',
      'visibility'
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'precipitation_probability_max'
    ].join(',')
  });

  let response;

  try {
    response = await fetch(`${FORECAST_ENDPOINT}?${searchParams.toString()}`);
  } catch (error) {
    throw new AppError(503, 'Unable to reach the weather service. Please check your network connection.');
  }

  if (!response.ok) {
    throw new AppError(502, 'The weather service returned an unexpected response.');
  }

  return response.json();
}

export async function getWeatherByCity(city) {
  const location = await geocodeCity(city);
  const forecastData = await fetchForecast(location.latitude, location.longitude);
  const isDay = forecastData.current?.is_day === 1;
  const currentDescriptor = getWeatherDescriptor(forecastData.current?.weather_code, isDay);

  const dailyForecast = Array.isArray(forecastData.daily?.time)
    ? forecastData.daily.time.map((date, index) => {
        const forecastDescriptor = getWeatherDescriptor(forecastData.daily.weather_code[index], true);

        return {
          date,
          day: formatDayLabel(date),
          condition: forecastDescriptor.condition,
          iconKey: forecastDescriptor.iconKey,
          temperatureMax: roundValue(forecastData.daily.temperature_2m_max[index]),
          temperatureMin: roundValue(forecastData.daily.temperature_2m_min[index]),
          feelsLikeMax: roundValue(forecastData.daily.apparent_temperature_max[index]),
          feelsLikeMin: roundValue(forecastData.daily.apparent_temperature_min[index]),
          precipitationChance: roundValue(
            forecastData.daily.precipitation_probability_max[index]
          )
        };
      })
    : [];

  return {
    location: {
      city: location.name,
      country: location.country,
      latitude: location.latitude,
      longitude: location.longitude,
      timezone: forecastData.timezone || location.timezone || 'auto'
    },
    current: {
      temperature: roundValue(forecastData.current?.temperature_2m),
      feelsLike: roundValue(forecastData.current?.apparent_temperature),
      condition: currentDescriptor.condition,
      iconKey: currentDescriptor.iconKey,
      humidity: roundValue(forecastData.current?.relative_humidity_2m),
      windSpeed: roundValue(forecastData.current?.wind_speed_10m),
      pressure: roundValue(forecastData.current?.pressure_msl),
      visibility: formatVisibility(forecastData.current?.visibility),
      isDay
    },
    forecast: dailyForecast
  };
}
