const apiError = require("../utils/apiError");
const authorization = (...roles) => {
  return (req, res, next) => {
  
    if (!req.user) {
      return next(apiError.unauthorized("Please login first"));
    }

    if (!roles.includes(req.user.role)) {

      return next(
        apiError.forbidden(`Role '${req.user.role}' is not allowed to access this resource`)
      );
    }

    next();
  };
};

module.exports = authorization;
