const express = require("express");
const dotenv = require("dotenv");
const app = express();
const helmet = require("helmet");
const authRouter = require("./modules/auth/auth.route");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");
const cookieParser = require("cookie-parser");
const mongosanitize = require("express-mongo-sanitize");
const { apiResponse } = require("./utils/apiResponse");
const { asyncHandler } = require("./utils/asyncHandler");

app.use(mongosanitize());
dotenv.config();
app.use(cookieParser());

app.use(morgan("dev"));
app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));
app.use(helmet());
app.use(express.json());

app.use("/auth", authRouter);
app.get("/api/v1/health", (_req, res) =>
  res.status(200).json(
    apiResponse(
      200,
      {
        service: "ecom-backend",
        env: process.env.NODE_ENV,
        uptimeSeconds: Math.round(process.uptime()),
        timestamp: new Date().toISOString(),
      },
      "API is running",
    ),
  ),
);

app.get(
  "/api/v1/boom",
  asyncHandler(async () => {
    throw apiError(
      418,
      "This error was thrown on purpose to test errorHandler",
    );
  }),
);

app.use(notfount);
app.use(apiError)

module.exports = {app}