require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");

const connectDB = require("./src/config/db");
const authRouter = require("./src/routes/auth.route");
const productRouter = require("./src/routes/product.route");
const addressRouter = require("./src/routes/address.route");
const reviewRouter = require("./src/routes/review.route");
const staffRouter = require("./src/routes/staff.route");
const { notFound, errorHandler } = require("./src/middlewares/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());

app.use("/auth", authRouter);
app.use("/products", productRouter);
app.use("/addresses", addressRouter);
app.use("/reviews", reviewRouter);
app.use("/staff", staffRouter);

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
};

if (require.main === module) {
  startServer().catch((error) => {
    console.error("Server startup failed:", error.message);
    process.exitCode = 1;
  });
}

module.exports = { app, startServer };
