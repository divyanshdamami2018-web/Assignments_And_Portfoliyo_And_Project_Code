const ReviewModel = require("../model/reviewModel");
const apiError = require("../utils/apiError");

const createReview = async (data) => {
  const duplicateReview = await ReviewModel.findOne({
    title: data.title,
    comment: data.comment,
    rating: data.rating,
    reviewerName: data.reviewerName,
  });

  if (duplicateReview) {
    throw apiError.conflict("A duplicate review already exists");
  }

  return ReviewModel.create(data);
};

const getReviews = async (queryParams) => {
  const { status, minRating, maxRating, page, limit } = queryParams;
  const filter = {};

  if (status) filter.status = status;
  if (minRating !== undefined || maxRating !== undefined) {
    filter.rating = {};
    if (minRating !== undefined) filter.rating.$gte = minRating;
    if (maxRating !== undefined) filter.rating.$lte = maxRating;
  }

  const skip = (page - 1) * limit;
  const [reviews, total] = await Promise.all([
    ReviewModel.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    ReviewModel.countDocuments(filter),
  ]);

  return {
    reviews,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
};

module.exports = {
  createReview,
  getReviews,
};
