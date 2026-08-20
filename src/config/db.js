const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
require("dotenv").config();

const mongo_URL =
  process.env.db_URL ||
  "mongodb+srv://divyanshdamami2018_db_user:s0m86i5yl9TFyyog@cluster0.ybsdpcf.mongodb.net/Assign_1?retryWrites=true&w=majority";

const connectDB = async () => {
  try {
    console.log("Attempting to connect to MongoDB...");
    await mongoose.connect(mongo_URL, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 5000,
    });
    console.log("Database connection established");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    throw error;
  }
};

module.exports = connectDB;
