const express = require("express");
const validationMiddleware = require("../middlewares/validationMiddleware");
const reviewController = require("../controller/reviewController");
const {
  createReviewSchema,
  getReviewsSchema,
  reviewIdSchema,
  updateReviewSchema,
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

reviewRouter.get(
  "/getSingleReview/:id",
  validationMiddleware(reviewIdSchema, "params"),
  reviewController.getSingleReview,
);

reviewRouter.patch(
  "/updateReview/:id",
  validationMiddleware(reviewIdSchema, "params"),
  validationMiddleware(updateReviewSchema),
  reviewController.updateReview,
);

reviewRouter.delete(
  "/deleteReview/:id",
  validationMiddleware(reviewIdSchema, "params"),
  reviewController.deleteReview,
);

module.exports = reviewRouter;
