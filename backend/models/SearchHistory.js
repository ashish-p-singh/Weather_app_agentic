import mongoose from 'mongoose';

const searchHistorySchema = new mongoose.Schema(
  {
    cityName: {
      type: String,
      required: true,
      trim: true
    },
    country: {
      type: String,
      required: true,
      trim: true
    },
    latitude: {
      type: Number,
      required: true
    },
    longitude: {
      type: Number,
      required: true
    },
    normalizedKey: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    searchedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    versionKey: false
  }
);

const SearchHistory = mongoose.model('SearchHistory', searchHistorySchema);

export default SearchHistory;
