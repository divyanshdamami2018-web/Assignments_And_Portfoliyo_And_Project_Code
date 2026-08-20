

const ProductModel = require("../model/productModel");
const apiError = require("../utils/apiError");
const { escapeRegex, buildSort, buildPaginationMeta } = require("../utils/helpers");

// Sort sirf in fields pe allow — Joi bhi check karta hai, yahan bhi.
// Do jagah check karna "defense in depth" hai (ek layer fail ho to dusri bachaaye).
const SORTABLE_FIELDS = ["name", "price", "category"];

const LIST_FIELDS = "-SKU";

const _buildFilter = ({ category, minPrice, maxPrice }) => {
  const filter = {};

  if (category) filter.category = category;

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};
    if (minPrice !== undefined) filter.price.$gte = minPrice;
    if (maxPrice !== undefined) filter.price.$lte = maxPrice;
  }


  return filter;
};

const createProduct = async (data) => {

  const productExist = await ProductModel.findOne({ SKU: data.SKU });

  if (productExist) {
  
    throw apiError.conflict(`Product with SKU '${data.SKU}' already exists`);
  }


  const newProduct = await ProductModel.create(data);
  return newProduct;
};

const getAllProducts = async (queryParams) => {
  const { page, limit, sortBy } = queryParams;

  const filter = _buildFilter(queryParams);
  const sort = buildSort(sortBy, SORTABLE_FIELDS);

  const skip = (page - 1) * limit;

  const [products, totalResults] = await Promise.all([
    ProductModel.find(filter)
      .select(LIST_FIELDS)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),

    ProductModel.countDocuments(filter),
  ]);

  return {
    products,
    meta: buildPaginationMeta({ page, limit, totalResults }),
  };
};

const searchProducts = async (queryParams) => {
  const { q, page, limit, sortBy } = queryParams;

  const safeKeyword = escapeRegex(q);

  const searchRegex = new RegExp(safeKeyword, "i");

  const filter = {

    ..._buildFilter(queryParams),

    $or: [
      { name: searchRegex },       
      { description: searchRegex },
      { category: searchRegex },    // "Book" likho to Books category ke sab aa jaayenge
      { SKU: searchRegex },         // internal lookup ke liye (admin/seller ko kaam aata hai)
    ],
  };

  const sort = buildSort(sortBy, SORTABLE_FIELDS);
  const skip = (page - 1) * limit;

  const [products, totalResults] = await Promise.all([
    ProductModel.find(filter)
      .select(LIST_FIELDS)
      .sort(sort)
      .skip(skip)
      .limit(limit)
    
      .maxTimeMS(5000)
      .lean(),

    ProductModel.countDocuments(filter).maxTimeMS(5000),
  ]);

  return {
    products,
    meta: {
      ...buildPaginationMeta({ page, limit, totalResults }),
      keyword: q, 
    },
  };
};

const getProductById = async (id) => {
  const product = await ProductModel.findById(id);

  if (!product) {
    throw apiError.notFound("Product");
  }

  return product;
};

const updateProduct = async (id, updateData) => {
  const product = await ProductModel.findById(id);
  if (!product) {
    throw apiError.notFound("Product");
  }

 
  if (updateData.SKU && updateData.SKU !== product.SKU) {
    const skuTaken = await ProductModel.findOne({
      SKU: updateData.SKU,
  
      _id: { $ne: id },
    });

    if (skuTaken) {
      throw apiError.conflict(`SKU '${updateData.SKU}' is already used by another product`);
    }
  }

  Object.assign(product, updateData);

  await product.save();

  return product;
};

const deleteProduct = async (id) => {
  const product = await ProductModel.findByIdAndDelete(id);

  if (!product) {
    throw apiError.notFound("Product");
  }

  return product;

};

module.exports = {
  createProduct,
  getAllProducts,
  searchProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
