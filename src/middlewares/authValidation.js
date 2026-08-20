const jwt = require("jsonwebtoken");

let secretKey = process.env.secret_key;

const AuthModel = require("../model/authModel");
const apiError = require("../utils/apiError");

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return next(apiError.unauthorized("Access denied. No token provided."));
    }

    const decoded = jwt.verify(token, secretKey);
    const userData = await AuthModel.findById(decoded.id);

    if (!userData) {
      return next(apiError.unauthorized("Please login first"));
    }

    req.user = userData;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authMiddleware;
