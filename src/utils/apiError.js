
/**
 * createError — error banane wala main function
 *
 * @param {number} statusCode - 400, 404, 409...
 * @param {string} message    - user ko dikhne wala message
 * @param {Array}  errors     - field-wise validation errors (optional)
 * @returns {Error}
 */
const createError = (statusCode, message, errors = []) => {

  const error = new Error(message);

  error.statusCode = statusCode;
  error.errors = errors;
  error.isOperational = true;

  return error;
};

const badRequest = (message = "Bad request", errors = []) => createError(400, message, errors);

const unauthorized = (message = "Please login first") => createError(401, message);

const forbidden = (message = "You are not allowed to perform this action") =>
  createError(403, message);

const notFound = (resource = "Resource") => createError(404, `${resource} not found`);

const conflict = (message = "Already exists") => createError(409, message);

module.exports = {
  createError,
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  conflict,
};
