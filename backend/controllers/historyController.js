import SearchHistory from '../models/SearchHistory.js';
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

export const getHistory = asyncHandler(async (req, res) => {
  ensureDatabaseAvailable();

  const requestedLimit = Number.parseInt(req.query.limit ?? '8', 10);
  const limit = Number.isNaN(requestedLimit) ? 8 : Math.min(Math.max(requestedLimit, 1), 20);

  const items = await SearchHistory.find()
    .sort({ searchedAt: -1 })
    .limit(limit);

  res.status(200).json({
    success: true,
    items
  });
});

export const saveHistory = asyncHandler(async (req, res) => {
  ensureDatabaseAvailable();

  const location = sanitizeSavedLocation(req.body);
  const normalizedKey = normalizeLocationKey(location.cityName, location.country);

  const item = await SearchHistory.findOneAndUpdate(
    { normalizedKey },
    {
      ...location,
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

  res.status(200).json({
    success: true,
    item
  });
});

export const deleteHistoryItem = asyncHandler(async (req, res) => {
  ensureDatabaseAvailable();

  const deletedItem = await SearchHistory.findByIdAndDelete(req.params.id);

  if (!deletedItem) {
    throw new AppError(404, 'Search history item not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Search history item deleted.'
  });
});

export const clearHistory = asyncHandler(async (req, res) => {
  ensureDatabaseAvailable();

  const result = await SearchHistory.deleteMany({});

  res.status(200).json({
    success: true,
    message: 'Search history cleared.',
    deletedCount: result.deletedCount
  });
});
