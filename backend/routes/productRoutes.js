const express = require("express");
const router = express.Router();

const { productController } = require("../controllers/productController");

router.get("/listProducts", productController.listProduct); 
router.post("/addProduct", productController.addProduct); 
router.post("/updateProduct/:id", productController.updateProduct); 
router.delete("/deleteProduct/:id", productController.deleteProduct); 

router.get("/listCategories", productController.listCategories); 
router.post("/addCategory", productController.addCategory); 
router.post("/updateCategory/:id", productController.updateCategory); 
router.delete("/deleteCategory/:id", productController.deleteCategory); 

module.exports = router;
