

const apiError = require("../utils/apiError");

/**
 * @param {Object} schema   - Joi schema
 * @param {string} property - "body" | "query" | "params"  (default: "body")
 */
const validationMiddleware = (schema, property = "body") => {

  return (req, res, next) => {
    const { value, error } = schema.validate(req[property], {
      abortEarly: false,  // SAARI galtiyan ek saath batao, pehli pe ruko mat
      stripUnknown: true, // schema me jo field nahi hai use CHUP-CHAAP hata do
      convert: true,      // "10" (string) -> 10 (number). Query params hamesha string hote hain
    });

    if (error) {

      const errors = error.details.map((detail) => ({
        field: detail.path.join("."),          // ['price'] -> "price"
        message: detail.message.replace(/"/g, ""), // extra quotes hata do
      }));


      return next(apiError.badRequest("Validation failed", errors));
    }

    if (property === "query") {
    
      Object.defineProperty(req, "query", {
        value,
        writable: true,
        configurable: true,
        enumerable: true,
      });
    } else {
      req[property] = value;
    }

    next();
  };
};

module.exports = validationMiddleware;
