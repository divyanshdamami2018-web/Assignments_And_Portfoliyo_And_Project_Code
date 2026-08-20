const apiError = require("../utils/apiError");
const httpStatus = require("../utils/httpStatus");

const notFound = (req, res, next) => next(apiError.notFound("Route not found"));

const errorHandler = (err, req, res, next) => {
  let statusCode = httpStatus.INTERNAL_SERVER_ERROR;
  let message = "Internal server error";
  let errors = [];

  if (err.statusCode) {
    statusCode = err.statusCode;
    message = err.message || message;
    errors = err.errors || errors;
  }

  if (err.name === "CastError") {
    statusCode = httpStatus.BAD_REQUEST;
    message = `Invalid value for '${err.path}'`;
  } else if (err.name === "ValidationError") {
    statusCode = httpStatus.BAD_REQUEST;
    message = "Validation failed";
    errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
  } else if (err.code === 11000) {
    statusCode = httpStatus.CONFLICT;
    const field = Object.keys(err.keyValue || {})[0] || "field";
    message = `This ${field} already exists`;
  } else if (err.name === "JsonWebTokenError") {
    statusCode = httpStatus.UNAUTHORIZED;
    message = "Invalid token";
  } else if (err.name === "TokenExpiredError") {
    statusCode = httpStatus.UNAUTHORIZED;
    message = "Token expired";
  } else if (err.name === "SyntaxError" && "body" in err) {
    statusCode = httpStatus.BAD_REQUEST;
    message = "Invalid JSON in request body";
  }

  if (statusCode >= 500) {
    console.error(`[ERROR] ${req.method} ${req.originalUrl}`, err);
  } else {
    console.warn(
      `[WARN] ${req.method} ${req.originalUrl} -> ${statusCode}: ${message}`,
    );
  }

  res.status(statusCode).json({
    success: false,
    message,

    errors,

    ...(process.env.NODE_ENV === "production" ? {} : { stack: err.stack }),
  });
};

module.exports = { notFound, errorHandler };
