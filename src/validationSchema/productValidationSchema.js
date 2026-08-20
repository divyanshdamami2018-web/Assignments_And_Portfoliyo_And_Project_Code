const joi = require("joi");
const CATEGORIES = ["Electronics", "Clothing", "Books", "Home", "Sports"];
const objectId = joi
  .string()
  .pattern(/^[0-9a-fA-F]{24}$/)
  .messages({ "string.pattern.base": "{#label} must be a valid MongoDB ObjectId" });

const pagination = {
  page: joi.number().integer().min(1).default(1),

  limit: joi.number().integer().min(1).max(100).default(10),
};

const sortBy = joi
  .string()
  .pattern(/^(name|price|category):(asc|desc)(,(name|price|category):(asc|desc))*$/)
  .messages({
    "string.pattern.base":
      'sortBy must look like "price:asc" or "category:asc,price:desc" (allowed: name, price, category)',
  });

const createProductSchema = joi.object({

  name: joi.string().trim().min(2).max(64).required(),

  SKU: joi.string().trim().min(1).max(64).required(),

 
  price: joi.number().min(0).required(),

  description: joi.string().trim().max(264).allow(""),

  category: joi
    .string()
    .trim()
    .valid(...CATEGORIES)
    .required()
    .messages({ "any.only": `category must be one of: ${CATEGORIES.join(", ")}` }),
});

const getAllProductsSchema = joi.object({
  category: joi.string().trim().valid(...CATEGORIES),
  minPrice: joi.number().min(0),

  maxPrice: joi.number().min(0).greater(joi.ref("minPrice")).messages({
    "number.greater": "maxPrice must be greater than minPrice",
  }),
  sortBy,
  ...pagination,
});

const searchProductSchema = joi.object({

  q: joi.string().trim().min(1).max(80).required().messages({
    "any.required": "Search keyword (q) is required",
    "string.empty": "Search keyword cannot be empty",
  }),

  category: joi.string().trim().valid(...CATEGORIES),
  minPrice: joi.number().min(0),
  maxPrice: joi.number().min(0).greater(joi.ref("minPrice")).messages({
    "number.greater": "maxPrice must be greater than minPrice",
  }),
  sortBy,
  ...pagination,
});

const productIdSchema = joi.object({
  id: objectId.required(),
});

const updateProductSchema = joi
  .object({

    name: joi.string().trim().min(2).max(64),
    SKU: joi.string().trim().min(1).max(64),
    price: joi.number().min(0),
    description: joi.string().trim().max(264).allow(""),
    category: joi
      .string()
      .trim()
      .valid(...CATEGORIES),
  })
  
  .min(1)
  .messages({ "object.min": "At least one field is required to update" });

module.exports = {

  validationProductSchema: createProductSchema,

  createProductSchema,
  getAllProductsSchema,
  searchProductSchema,
  productIdSchema,
  updateProductSchema,
  CATEGORIES,
};
