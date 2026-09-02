const express = require("express");
const authenticate = require("../../middlewares/authenticate.middleware");
const { getMe, updateMe, deleteMe } = require("./user.controller");

const userRouter = express.Router();
userRouter.use(authenticate);
userRouter.get("/me", getMe);
userRouter.patch("/me", updateMe);
userRouter.delete("/me", deleteMe);

module.exports = userRouter;

//update own  use profile4
userRouter.path 