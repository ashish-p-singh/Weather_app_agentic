export class AppError extends Error {
  constructor(statusCode, message, details = null) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

export function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

export function notFoundHandler(req, res, next) {
  next(new AppError(404, `Route not found: ${req.originalUrl}`));
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  let statusCode = error.statusCode || 500;
  let message = error.message || 'Something went wrong on the server.';

  if (error.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid resource identifier.';
  }

  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed for the submitted data.';
  }

  if (error.code === 11000) {
    statusCode = 409;
    message = 'This item already exists.';
  }

  if (error.name === 'TypeError' && message === 'fetch failed') {
    statusCode = 503;
    message = 'Unable to reach the weather service. Please try again.';
  }

  res.status(statusCode).json({
    success: false,
    message,
    details: error.details || null
  });
}
