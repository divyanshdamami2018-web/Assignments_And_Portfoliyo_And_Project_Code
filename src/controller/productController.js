

const productService = require("../service/productService");
const httpStatus = require("../utils/httpStatus");

const createProduct = async (req, res) => {
  const product = await productService.createProduct(req.body);

  res.status(httpStatus.CREATED).json({
    success: true,
    message: "Product created successfully",
    data: product,
  });
};

const getAllProducts = async (req, res) => {

  const { products, meta } = await productService.getAllProducts(req.query);

  res.status(httpStatus.OK).json({
    success: true,
    message: "Products fetched successfully",
    data: products,
    meta, 
  });
};

const searchProducts = async (req, res) => {
  const { products, meta } = await productService.searchProducts(req.query);

  const message = products.length
    ? `${meta.totalResults} product(s) found for "${meta.keyword}"`
    : `No products found for "${meta.keyword}"`;

  res.status(httpStatus.OK).json({
    success: true,
    message,
    data: products,
    meta,
  });
};


const getSingleProduct = async (req, res) => {
  const product = await productService.getProductById(req.params.id);

  res.status(httpStatus.OK).json({
    success: true,
    message: "Product fetched successfully",
    data: product,
  });
};


const updateSingleProduct = async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body);

  res.status(httpStatus.OK).json({
    success: true,
    message: "Product updated successfully",
    data: product,
  });
};


const deleteProduct = async (req, res) => {
  await productService.deleteProduct(req.params.id);


  res.status(httpStatus.OK).json({
    success: true,
    message: "Product deleted successfully",
    data: null,
  });
};

module.exports = {
  createProduct,
  getAllProducts,
  searchProducts,
  getSingleProduct,
  updateSingleProduct,
  deleteProduct,
};
