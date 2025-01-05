const express = require("express");
const router = express.Router();
const authRoutes = require("./authRoutes");
const productRoutes=require('./productRoutes')

router.use("/users", authRoutes);
router.use("/list",productRoutes)

module.exports = router;
