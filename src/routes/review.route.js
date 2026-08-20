const express = require("express");
const validationMiddleware = require("../middlewares/validationMiddleware");
const reviewController = require("../controller/reviewController");
const {
  createReviewSchema,
  getReviewsSchema,
} = require("../validationSchema/reviewValidationSchema");

const reviewRouter = express.Router();

reviewRouter.post(
  "/createReview",
  validationMiddleware(createReviewSchema),
  reviewController.createReview,
);

reviewRouter.get(
  "/getReviews",
  validationMiddleware(getReviewsSchema, "query"),
  reviewController.getReviews,
);

module.exports = reviewRouter;
