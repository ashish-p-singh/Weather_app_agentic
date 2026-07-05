import FavoriteCity from '../models/FavoriteCity.js';
import { isDatabaseConnected } from '../config/database.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';

function ensureDatabaseAvailable() {
  if (!isDatabaseConnected()) {
    throw new AppError(503, 'Database is currently unavailable. Make sure MongoDB is running.');
  }
}

function normalizeLocationKey(cityName, country) {
  return `${cityName}-${country}`.trim().toLowerCase().replace(/\s+/g, '-');
}

function sanitizeSavedLocation(payload) {
  const cityName = String(payload.cityName ?? '')
    .trim()
    .replace(/\s+/g, ' ');
  const country = String(payload.country ?? '')
    .trim()
    .replace(/\s+/g, ' ');
  const latitude = Number(payload.latitude);
  const longitude = Number(payload.longitude);

  if (!cityName || !country) {
    throw new AppError(400, 'City name and country are required.');
  }

  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
    throw new AppError(400, 'Latitude must be a valid number between -90 and 90.');
  }

  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    throw new AppError(400, 'Longitude must be a valid number between -180 and 180.');
  }

  return {
    cityName,
    country,
    latitude,
    longitude
  };
}

export const getFavorites = asyncHandler(async (req, res) => {
  ensureDatabaseAvailable();

  const items = await FavoriteCity.find().sort({ addedAt: -1 });

  res.status(200).json({
    success: true,
    items
  });
});

export const addFavorite = asyncHandler(async (req, res) => {
  ensureDatabaseAvailable();

  const location = sanitizeSavedLocation(req.body);
  const normalizedKey = normalizeLocationKey(location.cityName, location.country);

  const existingFavorite = await FavoriteCity.findOne({ normalizedKey });

  if (existingFavorite) {
    return res.status(200).json({
      success: true,
      item: existingFavorite,
      message: 'City is already in favourites.'
    });
  }

  const item = await FavoriteCity.create({
    ...location,
    normalizedKey
  });

  return res.status(201).json({
    success: true,
    item,
    message: 'City added to favourites.'
  });
});

export const deleteFavorite = asyncHandler(async (req, res) => {
  ensureDatabaseAvailable();

  const deletedItem = await FavoriteCity.findByIdAndDelete(req.params.id);

  if (!deletedItem) {
    throw new AppError(404, 'Favourite city not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Favourite city removed.'
  });
});
