const policies = require("../config/policies");
const { ProductModel } = require("../model");

const loadProductData = async (req, res, next) => {
  const productData = await ProductModel.findById(req.params.id);
  if (!productData) {
    return res.send("Product not Found");
  }
  req.product = productData;
  next();
};

const abacMiddleware = (action) => (req, res, next) => {
  const rules = policies[action];
  if (!rules) {
    return res.status(400).json({
      message: "Action policies not found",
    });
  }
  const attributesObject = {
    user: req.user,
    product: req.product,
  };
  if (!rules(attributesObject)) {
    return res.status(403).json({
      message: "Access denied",
    });
  }
  next();
};

module.exports = { abacMiddleware, loadProductData };

