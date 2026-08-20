const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Review title is required"],
      trim: true,
      minLength: 3,
      maxLength: 80,
    },
    comment: {
      type: String,
      required: [true, "Review comment is required"],
      trim: true,
      minLength: 10,
      maxLength: 500,
      validate: {
        validator(value) {
          return value.trim().length > 0;
        },
        message: "Review comment cannot contain only whitespace",
      },
    },
    rating: {
      type: Number,
      required: [true, "Review rating is required"],
      min: 1,
      max: 5,
      validate: {
        validator(value) {
          return Number.isInteger(value);
        },
        message: "Rating must be a whole number",
      },
    },
    reviewerName: {
      type: String,
      required: [true, "Reviewer name is required"],
      trim: true,
      minLength: 2,
      maxLength: 50,
    },
    status: {
      type: String,
      enum: {
        values: ["pending", "approved", "rejected"],
        message: "{VALUE} is not a valid status",
      },
      default: "pending",
    },
    isVerifiedPurchase: {
      type: Boolean,
      default: false,
    },
    helpfulCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("review", reviewSchema);
