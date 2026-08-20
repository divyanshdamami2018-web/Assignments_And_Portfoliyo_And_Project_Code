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

const badRequest = (message = "Bad request", errors = []) =>
  createError(400, message, errors);

const unauthorized = (message = "Please login first", errors = []) =>
  createError(401, message, errors);

const forbidden = (
  message = "You are not allowed to perform this action",
  errors = [],
) => createError(403, message, errors);

const notFound = (resource = "Resource", errors = []) => {
  const message = resource.endsWith(" not found")
    ? resource
    : `${resource} not found`;

  return createError(404, message, errors);
};

const conflict = (message = "Already exists", errors = []) =>
  createError(409, message, errors);

module.exports = {
  createError,
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  conflict,
};
