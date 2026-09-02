const express = require("express")
const BrandRouter = express.Router();
const BrandController = require("./brand.controller");
const { upload } = require("../../middlewares/upload.middleware");
const loadResource = require("../../middlewares/loadResource.middleware");
const BrandModel = require("../../models/brand.model");
const validattionMiddleware = require("../../middlewares/authenticate.middleware");

// get all brands (Public)
BrandRouter.get("/",BrandController.getBrandsController);

BrandRouter.use(validattionMiddleware);
// Private
BrandRouter.post("/",upload.single("logo"),BrandController.createBrandController);

BrandRouter.patch("/:id",loadResource(BrandModel),upload.single("logo"),BrandController.updateBrandController);

BrandRouter.delete("/:id",loadResource(BrandModel),BrandController.deleteBrandController);


module.exports = BrandRouter;