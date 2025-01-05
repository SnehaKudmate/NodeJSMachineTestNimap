const db = require("../config/db");
const responseHandler = require('../middleware/responseMiddleware');
const createLogger = require('../utils/logger')
const logger = createLogger("Product_Service");

const productServices = {
    addCategory: async (req) => {
        const { name } = req;
        try {
            const existingCategory = await db("categories")
                .select("id")
                .where("name", name)
                .first();

            if (existingCategory) {
                logger.error("Category Already Exist", existingCategory)
                return responseHandler.failed("Category_Exists", "Category with the same name already exists");
            }

            const [categoryId] = await db("categories").insert({
                name: name,
            }).returning('id');
            logger.info("Category Added", categoryId)
            return responseHandler.success("Category_Added", categoryId);
        } catch (error) {
            logger.error("Error adding category:", error)
            throw error;
        }
    },

    listCategories: async () => {
        try {
            const categories = await db("categories").select("id", "name", "created_at");
            logger.info("Category Fetched", categories)
            return responseHandler.success("Category_List_Fetched", categories);
        } catch (error) {
            logger.error("Error fetching category:", error)
            throw error;
        }
    },

    updateCategory: async (categoryId, name) => {
        try {
            const updatedRows = await db("categories")
                .where({ id: categoryId })
                .update({ name: name, updated_at: new Date() });

            if (updatedRows === 0) {
                return responseHandler.failed("Category_Not_Found", "No product found with the provided ID");
            }
            logger.info("Category Updated", categoryId)
            return responseHandler.success("Category_Updated", categoryId);
        } catch (error) {
            logger.error("Error updating category:", error)
            throw error;
        }
    },

    deleteCategory: async (categoryId) => {
        try {
            const updatedRows = await db("categories").where({ id: categoryId }).del();
            if (updatedRows === 0) {
                return responseHandler.failed("Category_Not_Found", "No product found with the provided ID");
            }
            logger.info("Category Deleted", categoryId)

            return responseHandler.success("Category_Deleted", categoryId);
        } catch (error) {
            logger.error("Error deleting category:", error)
            throw error;
        }
    },

    addProduct: async (req) => {
        const { product_name, price, category_id } = req;
        try {
            const existingProduct = await db("products")
                .select("id")
                .where("name", product_name)
                .first();

            if (existingProduct) {
                logger.error("Product Already Exist", existingProduct)

                return responseHandler.failed("Product_Exists", existingProduct);
            }

            const [productId] = await db("products").insert({
                name: product_name,
                price: price,
                category_id: category_id,
            });
            logger.info("Product Added", productId)

            return responseHandler.success("Product_Added", productId);
        } catch (error) {
            logger.error("Error adding product:", error)

            throw error;
        }
    },

    listProduct: async (page, limit) => {
        try {
            const offset = (page - 1) * limit;
            const products = await db("products")
                .select("id", "name", "price", "category_id", "created_at")
                .limit(limit)
                .offset(offset);

            const totalProducts = await db("products").count('id as count').first();
            const totalCount = totalProducts.count;
            const totalPages = Math.ceil(totalCount / limit);
            logger.info("Product Fetched", products)

            return responseHandler.success("Product_List_Fetched", {
                data: products,
                currentPage: page,
                totalPages: totalPages,
                totalCount: totalCount
            });
        } catch (error) {
            logger.error("Error Listing product:", error)
            throw error;
        }
    },

    updateProduct: async (productId, product_name, price, category_id) => {
        try {
            const updatedRows = await db("products")
                .update({
                    name: product_name,
                    price: price,
                    category_id: category_id,
                    updated_at: new Date()
                })
                .where('id', productId);

            if (updatedRows === 0) {
                logger.error("Product not ffound Exist", productId)

                return responseHandler.failed("Product_Not_Found", "No product found with the provided ID");
            }
            logger.info("Product Updated", productId)
            return responseHandler.success("Product_Updated", productId);
        } catch (error) {
            logger.error("Error Updating product:", error)

            throw error;
        }
    }
    ,

    deleteProduct: async (productId) => {
        try {
            const updatedRows = await db("products").del().where('id', productId);
            if (updatedRows === 0) {
                logger.error("Product Deleted", productId)

                return responseHandler.failed("Product_Not_Found", "No product found with the provided ID");
            }
            logger.info("Product Deleted", productId)

            return responseHandler.success("Product_Deleted", productId);
        } catch (error) {
            logger.error("Error deleting product:", error)
            throw error;
        }
    }
};

module.exports = { productServices };
