const express = require("express");
const authController = require("./auth.controller");

//Register Router
const authRouter = express.Router();
authRouter.post("/register", authController.registerController);
authRouter.post("/login", authController.loginController);
authRouter.post("/logout", authController.logoutController);
authRouter.post("/refresh", authController.refreshTokenController);
authRouter.post("/forgot-password", authController.forgotPassword);
authRouter.post("/reset-password/:token", authController.resetPassword);

module.exports = authRouter;
