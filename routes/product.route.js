const express = require('express');
const Product = require('../models/product.model');
const productRoute = require('./routes/product.route');
const { getProducts, getProduct, createProduct, updateProduct} = require('../routes/controllers/product.controllers');
const router = express.Router();

router.get("/", getProducts);
 
router.get('/:id', getProduct)

router.post("/", createProduct);

//update a product
router.put('/:id', updateProduct);

//delete a product
router.delete('/:id', deleteProduct);
 
 

module.exports = router;
