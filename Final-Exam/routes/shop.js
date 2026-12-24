const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

const PAGE_SIZE = 6;  // S = (10 mod 4) + 4
const LOW_STOCK = 6;  // L = (10 mod 6) + 2

const sortOptions = {
    price_asc: { price: 1, _id: 1 },
    price_desc: { price: -1, _id: 1 },
    newest: { createdAt: -1, _id: -1 }
};

// Puts a \ before special characters, so "(" is searched as normal text
function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Home page with search, category, sort and pagination
router.get("/", async function(req, res) {

    const q = String(req.query.q || "").trim();
    const category = String(req.query.category || "");
    let sort = String(req.query.sort || "newest");

    if (!Object.keys(sortOptions).includes(sort)) {
        sort = "newest";
    }

    const filter = {};

    if (q) {
        filter.name = { $regex: escapeRegex(q), $options: "i" };
    }

    if (category) {
        filter.category = category;
    }

    const total = await Product.countDocuments(filter);
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

    let page = Number(req.query.page);

    if (!Number.isInteger(page) || page < 1) {
        page = 1;
    }

    if (page > totalPages) {
        page = totalPages;
    }

    const products = await Product.find(filter)
        .sort(sortOptions[sort])
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE);

    const categories = await Product.distinct("category");

    // Every page link keeps the current search, category and sort
    function pageLink(number) {
        const params = new URLSearchParams({
            q: q,
            category: category,
            sort: sort,
            page: number
        });
        return "/?" + params.toString() + "#new-arrivals";
    }

    res.render("index", {
        title: "Limelight Online Clothing",
        products: products,
        categories: categories,
        q: q,
        category: category,
        sort: sort,
        page: page,
        total: total,
        totalPages: totalPages,
        lowStock: LOW_STOCK,
        pageLink: pageLink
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
