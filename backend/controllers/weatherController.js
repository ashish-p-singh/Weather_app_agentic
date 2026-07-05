import SearchHistory from '../models/SearchHistory.js';
import { isDatabaseConnected } from '../config/database.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import { getWeatherByCity } from '../services/weatherService.js';

function sanitizeCityName(rawCity) {
  const city = String(rawCity ?? '')
    .trim()
    .replace(/\s+/g, ' ');

  if (!city) {
    throw new AppError(400, 'Please enter a city name.');
  }

  if (city.length > 80) {
    throw new AppError(400, 'City names must be 80 characters or fewer.');
  }

  return city;
}

function normalizeLocationKey(cityName, country) {
  return `${cityName}-${country}`.trim().toLowerCase().replace(/\s+/g, '-');
}

async function saveSearchHistory(location) {
  if (!isDatabaseConnected()) {
    return {
      available: false,
      saved: false,
      message: 'Weather loaded, but MongoDB is currently unavailable so the search was not saved.'
    };
  }

  try {
    const normalizedKey = normalizeLocationKey(location.city, location.country);

    await SearchHistory.findOneAndUpdate(
      { normalizedKey },
      {
        cityName: location.city,
        country: location.country,
        latitude: location.latitude,
        longitude: location.longitude,
        normalizedKey,
        searchedAt: new Date()
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    return {
      available: true,
      saved: true,
      message: 'Search saved to recent history.'
    };
  } catch (error) {
    return {
      available: true,
      saved: false,
      message: 'Weather loaded, but the search history could not be saved.'
    };
  }
}

export const fetchWeather = asyncHandler(async (req, res) => {
  const city = sanitizeCityName(req.query.city);
  const weather = await getWeatherByCity(city);
  const database = await saveSearchHistory(weather.location);

  res.status(200).json({
    success: true,
    data: weather,
    database
  });
});
