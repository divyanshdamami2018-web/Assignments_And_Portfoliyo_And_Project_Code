
const validationMiddleware = require("../middlewares/validationMiddleware");


const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { registrationSchema, loginSchema } = require("../validationSchema/authValidationSchema");


const { AuthModel } = require("../model");

const secretKey = process.env.secret_key;

const authController = require("../controller/authController");

const exppress = require("express");

const authMiddleware = require("../middlewares/authValidation");

const authRouter = exppress.Router();

authRouter.post(
  "/register",
  validationMiddleware(registrationSchema), // body check (default "body" hai)
  authController.registerUser
);

authRouter.post("/login", validationMiddleware(loginSchema), authController.loginUser);

authRouter.post("/logout", authController.logoutUser);

authRouter.get("/getUserData/:id", async (req, res) => {
  try {
   
    let userData = await AuthModel.findById(req.params.id).populate("addresses");
    res.send(userData);
  } catch (err) {
    res.send(err);
  }
});

module.exports = authRouter;

