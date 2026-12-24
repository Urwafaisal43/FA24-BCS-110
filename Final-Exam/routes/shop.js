const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

// Home page
router.get("/", async function(req, res) {

    const products = await Product.find();

    res.render("index", {
        title: "Limelight Online Clothing",
        products: products
    });

});

// Product page
router.get("/products/:id", async function(req, res) {

    let product = null;

    // findById would throw an error for an ID like "abc", so check it first
    if (mongoose.isValidObjectId(req.params.id)) {
        product = await Product.findById(req.params.id);
    }

    if (!product) {
        return res.status(404).render("404", {
            title: "Product not found",
            message: "Product not found"
        });
    }

    res.render("product", {
        title: product.name + " - Limelight",
        product: product
    });

});

module.exports = router;
