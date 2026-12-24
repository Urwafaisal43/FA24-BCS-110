const express = require("express");

const router = express.Router();

// Home page
router.get("/", function(req, res) {
    res.render("index", { title: "Limelight Online Clothing" });
});

// Product page
router.get("/products/:id", function(req, res) {
    res.render("product", { title: "Product Details - Limelight" });
});

module.exports = router;
