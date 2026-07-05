import mongoose from 'mongoose';

mongoose.set('strictQuery', true);

export function watchDatabaseConnection() {
  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected.');
  });

  mongoose.connection.on('reconnected', () => {
    console.log('MongoDB reconnected.');
  });

  mongoose.connection.on('error', (error) => {
    console.error('MongoDB error:', error.message);
  });
}

export async function connectDatabase(mongoUri) {
  if (!mongoUri) {
    console.error('MongoDB connection skipped because MONGODB_URI is missing.');
    return false;
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000
    });

    console.log(`MongoDB connected to "${mongoose.connection.name}".`);
    return true;
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    return false;
  }
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}
