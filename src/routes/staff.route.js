const express = require("express");

const validationMiddleware = require("../middlewares/validationMiddleware");
const authMiddleware = require("../middlewares/authMiddleware");
const staffController = require("../controller/staffController");
const {
  staffRegisterSchema,
  staffLoginSchema,
} = require("../validationSchema/staffValidationSchema");

const staffRouter = express.Router();

staffRouter.post(
  "/register",
  validationMiddleware(staffRegisterSchema),
  staffController.registerStaff,
);

staffRouter.post(
  "/login",
  validationMiddleware(staffLoginSchema),
  staffController.loginStaff,
);

staffRouter.get("/me", authMiddleware, staffController.getCurrentStaff);

staffRouter.post("/logout", staffController.logoutStaff);

module.exports = staffRouter;
