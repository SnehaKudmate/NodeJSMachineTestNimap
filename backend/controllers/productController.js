const { productServices } = require('../services/productService');
const createLogger = require("../utils/logger");
const logger = createLogger("Product_Controller");
let Validator = require("validatorjs");
const { productRules, categoryRule } = require('../validationRules/rules');

const productController = {
    addCategory: async (req, res, next) => {
        try {
            let validation = new Validator(req.body, categoryRule);

            if (validation.fails()) {
                return res.status(400).json({ errors: validation.errors.errors });
            }

            const serviceResult = await productServices.addCategory(req.body);
            res.json(serviceResult);
        } catch (error) {
            logger.error(`Error adding category: ${error.message}`);
            next(error);
        }
    },

    listCategories: async (req, res, next) => {
        try {
            const serviceResult = await productServices.listCategories();
            res.json(serviceResult);
        } catch (error) {
            logger.error(`Error fetching categories: ${error.message}`);
            next(error);
        }
    },

    updateCategory: async (req, res, next) => {
        try {
            const categoryId = req.params.id;
            const { name } = req.body;
            let validation = new Validator(req.body, categoryRule);

            if (validation.fails()) {
                return res.status(400).json({ errors: validation.errors.errors });
            }

            const serviceResult = await productServices.updateCategory(categoryId, name);
            res.json(serviceResult);
        } catch (error) {
            logger.error(`Error updating category: ${error.message}`);
            next(error);
        }
    },

    deleteCategory: async (req, res, next) => {
        try {
            const categoryId = req.params.id;
            const serviceResult = await productServices.deleteCategory(categoryId);
            res.json(serviceResult);
        } catch (error) {
            logger.error(`Error deleting category: ${error.message}`);
            next(error);
        }
    },

    addProduct: async (req, res, next) => {
        try {
            let validation = new Validator(req.body, productRules);

            if (validation.fails()) {
                return res.status(400).json({ errors: validation.errors.errors });
            }

            const serviceResult = await productServices.addProduct(req.body);
            res.json(serviceResult);
        } catch (error) {
            logger.error(`Error adding product: ${error.message}`);
            next(error);
        }
    },

    listProduct: async (req, res, next) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 5;

            const serviceResult = await productServices.listProduct(page, limit);
            res.json(serviceResult);
        } catch (error) {
            logger.error(`Error listing products: ${error.message}`);
            next(error);
        }
    },

    updateProduct: async (req, res, next) => {
        try {
            const productId = req.params.id;
            const { product_name, price, category_id } = req.body;

            let validation = new Validator(req.body, productRules);

            if (validation.fails()) {
                return res.status(400).json({ errors: validation.errors.errors });
            }

            const serviceResult = await productServices.updateProduct(productId, product_name, price, category_id);
            res.json(serviceResult);
        } catch (error) {
            logger.error(`Error updating product: ${error.message}`);
            next(error);
        }
    },

    deleteProduct: async (req, res, next) => {
        try {
            const productId = req.params.id;
            const serviceResult = await productServices.deleteProduct(productId);
            res.json(serviceResult);
        } catch (error) {
            logger.error(`Error deleting product: ${error.message}`);
            next(error);
        }
    }
};

module.exports = { productController };
