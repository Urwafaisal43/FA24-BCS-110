const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const requireAdmin = require("../middleware/requireAdmin");

const router = express.Router();

// Takes only the product fields from the form
function getFormData(req) {

    const body = req.body || {};

    const data = {
        name: body.name,
        price: body.price,
        category: body.category,
        image: body.image,
        description: body.description
    };

    // If stock is left empty, a new product gets the default of 10
    if (body.stock) {
        data.stock = body.stock;
    }

    return data;

}

// Shows the form again with status 422, all errors and the typed values
function showFormErrors(res, error, options) {

    const errors = Object.values(error.errors).map(function(item) {
        return item.message;
    });

    res.status(422).render("admin/form", {
        title: options.heading + " - Limelight",
        heading: options.heading,
        action: options.action,
        product: options.product,
        categories: Product.categories,
        errors: errors
    });

}

function showNotFound(res) {
    res.status(404).render("404", {
        title: "Product not found",
        message: "Product not found"
    });
}

// Login form
router.get("/login", function(req, res) {

    if (req.session.isAdmin) {
        return res.redirect("/admin/products");
    }

    res.render("admin/login", {
        title: "Admin Login - Limelight",
        errors: req.flash("error")
    });

});

// Check the password
router.post("/login", function(req, res) {

    const password = req.body && req.body.password;

    if (password && password === process.env.ADMIN_PASSWORD) {
        req.session.isAdmin = true;
        return res.redirect("/admin/products");
    }

    res.status(401).render("admin/login", {
        title: "Admin Login - Limelight",
        errors: ["Incorrect password"]
    });

});

// Every route below this line needs a logged-in admin
router.use(requireAdmin);

// Logout
router.post("/logout", function(req, res, next) {

    req.session.destroy(function(error) {

        if (error) {
            return next(error);
        }

        res.clearCookie("connect.sid");
        res.redirect("/admin/login");

    });

});

// All products in a table
router.get("/products", async function(req, res) {

    const products = await Product.find().sort({ createdAt: -1, _id: -1 });

    res.render("admin/products", {
        title: "Manage Products - Limelight",
        products: products,
        success: req.flash("success")
    });

});

// Empty form for a new product
router.get("/products/new", function(req, res) {

    res.render("admin/form", {
        title: "Add Product - Limelight",
        heading: "ADD PRODUCT",
        action: "/admin/products",
        product: { stock: 10 },
        categories: Product.categories,
        errors: []
    });

});

// Create the product
router.post("/products", async function(req, res) {

    const data = getFormData(req);

    try {

        await Product.create(data);

    } catch (error) {

        if (error.name !== "ValidationError") {
            throw error;
        }

        return showFormErrors(res, error, {
            heading: "ADD PRODUCT",
            action: "/admin/products",
            product: req.body || {}
        });

    }

    req.flash("success", "Product created");
    res.redirect("/admin/products");

});

// Runs for every route that has :id, before the route itself
router.param("id", async function(req, res, next, id) {

    if (mongoose.isValidObjectId(id)) {
        req.product = await Product.findById(id);
    }

    if (!req.product) {
        return showNotFound(res);
    }

    next();

});

// Form filled with the saved product
router.get("/products/:id/edit", function(req, res) {

    res.render("admin/form", {
        title: "Edit Product - Limelight",
        heading: "EDIT PRODUCT",
        action: "/admin/products/" + req.params.id,
        product: req.product,
        categories: Product.categories,
        errors: []
    });

});

// Update the product
router.post("/products/:id", async function(req, res) {

    const data = getFormData(req);

    // Checks all fields first, so every error can be shown together
    const error = new Product(data).validateSync();

    if (error) {
        return showFormErrors(res, error, {
            heading: "EDIT PRODUCT",
            action: "/admin/products/" + req.params.id,
            product: req.body || {}
        });
    }

    await Product.findByIdAndUpdate(req.params.id, data, {
        runValidators: true
    });

    req.flash("success", "Product updated");
    res.redirect("/admin/products");

});

// Delete the product
router.post("/products/:id/delete", async function(req, res) {

    await Product.findByIdAndDelete(req.params.id);

    req.flash("success", "Product deleted");
    res.redirect("/admin/products");

});

module.exports = router;
