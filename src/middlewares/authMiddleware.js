const jwt = require("jsonwebtoken");

const StaffModel = require("../model/staffModel");
const apiError = require("../utils/apiError");

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return next(apiError.unauthorized("Authentication required"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const staff = await StaffModel.findById(decoded.id);

    if (!staff) {
      return next(apiError.unauthorized("Invalid authentication"));
    }

    req.user = staff;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authMiddleware;
