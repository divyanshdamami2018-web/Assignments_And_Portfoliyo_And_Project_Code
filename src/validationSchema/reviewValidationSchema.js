const joi = require("joi");

const reviewFields = {
  title: joi.string().trim().min(3).max(80),
  comment: joi.string().trim().min(10).max(500),
  rating: joi.number().integer().min(1).max(5),
  reviewerName: joi.string().trim().min(2).max(50),
};

// Creates a review from the client request body.
const createReviewSchema = joi.object({
  ...reviewFields,
  title: reviewFields.title.required(),
  comment: reviewFields.comment.required(),
  rating: reviewFields.rating.required(),
  reviewerName: reviewFields.reviewerName.required(),
});

// Filters reviews using the client request query.
const getReviewsSchema = joi
  .object({
    status: joi.string().valid("pending", "approved", "rejected"),
    minRating: joi.number().integer().min(1).max(5),
    maxRating: joi.number().integer().min(1).max(5),
    page: joi.number().integer().min(1).default(1),
    limit: joi.number().integer().min(1).max(20).default(10),
  })
  .custom((value, helpers) => {
    if (
      value.minRating !== undefined &&
      value.maxRating !== undefined &&
      value.maxRating < value.minRating
    ) {
      return helpers.message({
        "any.custom": "maxRating must be greater than or equal to minRating",
      });
    }

    return value;
  });

// Validates the review id from route parameters.
const reviewIdSchema = joi.object({
  id: joi
    .string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({
      "string.pattern.base": "id must be a valid MongoDB ObjectId",
    }),
});

// Partially updates a review from the client request body.
const updateReviewSchema = joi.object(reviewFields).min(1).messages({
  "object.min": "At least one review field is required to update",
});

module.exports = {
  createReviewSchema,
  getReviewsSchema,
  reviewIdSchema,
  updateReviewSchema,
};
