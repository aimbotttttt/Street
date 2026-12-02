export function errorHandler(err, _req, res, _next) {
  console.error('[Error]', err.message);

  const knownErrors = {
    EMAIL_EXISTS: { status: 409, message: 'An account with this email already exists' },
    INVALID_CREDENTIALS: { status: 401, message: 'Invalid email or password' },
    INVALID_REFRESH_TOKEN: { status: 401, message: 'Session expired. Please sign in again' },
    USER_NOT_FOUND: { status: 404, message: 'User not found' },
  };

  const known = knownErrors[err.message];
  if (known) {
    return res.status(known.status).json({
      success: false,
      message: known.message,
    });
  }

  if (err.name === 'ZodError') {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: err.errors?.map((e) => ({
        field: e.path?.join('.'),
        message: e.message,
      })),
    });
  }

  return res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Something went wrong' : err.message,
  });
}
