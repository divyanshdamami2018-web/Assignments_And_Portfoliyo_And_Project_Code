
const express = require("express");
const productRouter = express.Router();
const loadProductData =
  require("../middlewares/abacMiddleware").loadProductData;
const { abacMiddleware } = require("../middlewares/abacMiddleware");

const productController = require("../controller/productController");
const validationMiddleware = require("../middlewares/validationMiddleware");
const authMiddleware = require("../middlewares/authValidation");
const authorization = require("../middlewares/authorization");

const {
  createProductSchema,
  getAllProductsSchema,
  searchProductSchema,
  productIdSchema,
  updateProductSchema,
} = require("../validationSchema/productValidationSchema");

productRouter.post(
  "/createProduct",
  authMiddleware, // 1. Token valid hai?   fail -> 401
  authorization("admin", "seller"), // 2. Role allowed hai?  fail -> 403
  loadProductData, // 3. Product exist karta hai? fail -> 404
  validationMiddleware(createProductSchema), // 3. Body sahi hai?     fail -> 400
  productController.createProduct, // 4. Ab kaam karo
);


productRouter.get(
  "/getAllProducts",
  authMiddleware,
  authorization("admin", "seller", "user"),

  validationMiddleware(getAllProductsSchema, "query"),
  productController.getAllProducts,
);

productRouter.get(
  "/searchProducts",
  authMiddleware,
  authorization("admin", "seller", "user"),
  loadProductData,
  validationMiddleware(searchProductSchema, "query"),
  productController.searchProducts,
);

productRouter.get(
  "/getSingleProduct/:id",
  authMiddleware,
  authorization("admin", "seller", "user"),
  validationMiddleware(productIdSchema, "params"), // ObjectId format check
  productController.getSingleProduct,
);

productRouter.patch(
  "/updateSingleProduct/:id",
  authMiddleware,
  authorization("admin", "seller"),
  validationMiddleware(productIdSchema, "params"),
  validationMiddleware(updateProductSchema), // body (default)
  productController.updateSingleProduct,
);

productRouter.delete(
  "/deleteProduct/:id",
  authMiddleware,
  authorization("admin"), // sirf admin — delete sabse khatarnak operation hai
  validationMiddleware(productIdSchema, "params"),
  productController.deleteProduct,
);

module.exports = productRouter;
